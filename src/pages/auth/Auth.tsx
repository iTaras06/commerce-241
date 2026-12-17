import { useContext, useEffect, useState } from "react";
import './ui/Auth.css';
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useLocation, useNavigate } from "react-router-dom";
import { ButtonTypes, SiteButton } from "../../features/site_button/ui/SiteButton";
import UserService from "../../entities/user/lib/UserService";

function validateLogin(value: string): string[] {
    const errors: string[] = [];
    if (value.length < 3) {
        errors.push("Мінімум 3 символи");
    }
    if (/\s/.test(value)) {
        errors.push("Не повинно бути пробілів");
    }
    if (/[^a-zA-Z0-9а-яА-ЯіІїЇєЄґҐ_]/.test(value)) {
        errors.push("Без спецсимволів (дозволені лише літери, цифри та _)");
    }
    return errors;
}

function validatePassword(value: string): string[] {
    const errors: string[] = [];
    if (value.length < 5) {
        errors.push("Мінімум 5 символів");
    }
    if (!/[0-9]/.test(value)) {
        errors.push("Потрібна хоча б одна цифра");
    }
    if (!/[a-zа-яіїєґ]/.test(value)) {
        errors.push("Потрібна хоча б одна маленька літера");
    }
    if (!/[A-ZА-ЯІЇЄҐ]/.test(value)) {
        errors.push("Потрібна хоча б одна велика літера");
    }
    if (!/[^a-zA-Z0-9а-яА-ЯіІїЇєЄґҐ\s]/.test(value)) {
        errors.push("Потрібен хоча б один спецзнак (!@#$%^&* тощо)");
    }
    return errors;
}

export default function Auth() {

    const {user, setUser, setBusy} = useContext(AppContext);
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = (location.state as { from?: string } | null)?.from || "/profile";

    useEffect(() => {
        if (user) {
            navigate(redirectTo, { replace: true });
        }
    }, [user, navigate, redirectTo]);

    const [login, setLogin] = useState("user");//щоб входити до кабінету
    const [password, setPassword] = useState("User1!");// без пароля 
    const [isRemember, setRemember] = useState(false);


    // const [loginTouched, setLoginTouched] = useState(false);
    // const [passwordTouched, setPasswordTouched] = useState(false);
    const [loginTouched, setLoginTouched] = useState(true);//щоб входити до кабінету
    const [passwordTouched, setPasswordTouched] = useState(true);// без пароля 


    const loginErrors = validateLogin(login);
    const passwordErrors = validatePassword(password);

    const isFormValid = loginErrors.length === 0 && passwordErrors.length === 0;

    const onAuthClick = () => {
        setBusy(true);
        UserApi.authenticate(login, password)
        .then((u) => {
            if(u) {
                if(isRemember) {
                    UserService.saveLocal(u);
                }
                setUser(u);
            }
            else {
                alert("У вході відмовлено. Перевірте введені дані");
            }
        })
        .catch((err) => {
            console.error(err);
            alert("Помилка передачі даних. Спробуйте пізніше");
        })
        .finally(() => setBusy(false));
    };

    return <div className="auth-page-container">
        <h1>Вхід&nbsp;до&nbsp;профілю</h1>

        <div className="auth-field">
            <input type="text" placeholder="Логін" className={`auth-input ${
                        loginTouched
                            ? loginErrors.length > 0
                                ? "input-invalid"
                                : "input-valid"
                            : ""
                    }`}

                value={login} onChange={e => setLogin(e.target.value)} 
                onBlur={() => setLoginTouched(true)}/>

            {loginTouched && (
                loginErrors.length > 0 ? (
                    <ul className="validation-list validation-error">
                        {loginErrors.map((err, idx) => (
                            <li key={idx}>{err}</li>
                        ))}
                    </ul>
                ) : (
                    <div className="validation-success">✓ Логін коректний</div>
                )
            )}
        </div>

        
        <div className="auth-field">

            <input type="password" placeholder="*****" className={`auth-input ${
                        passwordTouched
                            ? passwordErrors.length > 0
                                ? "input-invalid"
                                : "input-valid"
                            : ""
                    }`}
                value={password} onChange={e => setPassword(e.target.value)} 
                onBlur={() => setPasswordTouched(true)}/>
            {passwordTouched && (
                passwordErrors.length > 0 ? (
                    <ul className="validation-list validation-error">
                        {passwordErrors.map((err, idx) => (
                            <li key={idx}>{err}</li>
                        ))}
                    </ul>
                ) : (
                    <div className="validation-success">✓ Пароль відповідає вимогам</div>
                )
            )}
        </div>

        <div className="auth-input">
            <input type="checkbox" checked={isRemember} id="remember"
                onChange={e => setRemember(e.target.checked)} />
            <label htmlFor="remember">Запам'ятати мене</label>
        </div>

            <SiteButton 
                buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
                title="Вхід"
                action={isFormValid ? onAuthClick : undefined} />
    </div>;
}
