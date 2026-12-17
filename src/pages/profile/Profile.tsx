import { useContext, useEffect } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import './ui/Profile.css';
import UserService from "../../entities/user/lib/UserService";
import CartService from "../../entities/cart/lib/CartService";
import type ICart from "../../entities/cart/model/ICart";


export default function Profile() {
    const {user, setUser, setActiveCart} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if(!user) {
            navigate("/auth");
        }
    }, [user, navigate]);

    const onExitClick = () => {
        if(confirm("Підтверджуєте вихід та видалення кошику?")) {
            UserService.deleteLocal();
            setUser(undefined);
            CartService.deleteLocal();
            setActiveCart(CartService.emptyCart);
        }
    };

    const formatGender = (gender?: string) => {
        if (gender === "m") return "Чоловіча";
        if (gender === "f") return "Жіноча";
        return "Не вказано";
    };

    if (!user) return null;

    // return <>
    // <h1>Мій кабінет</h1>
    // <img src={user?.imageUrl} />
    // <button onClick={onExitClick}>Вихід</button>
    // </>;


    
     return <div className="profile-page-container">
            <div className="profile-card">
                <h1 className="profile-title">Мій кабінет</h1>

                <div className="profile-header">
                    <img
                        src={user.imageUrl}
                        alt={user.name}
                        className="profile-avatar"
                    />
                    <div className="profile-name-block">
                        <h2>{user.name}</h2>
                        <span className="profile-badge">Особистий профіль</span>
                    </div>
                </div>

                <div className="profile-info-list">
                    <div className="profile-info-row">
                        <span className="profile-label">Ім'я</span>
                        <span className="profile-value">{user.name}</span>
                    </div>

                    <div className="profile-info-row">
                        <span className="profile-label">Email</span>
                        <span className="profile-value">{user.email}</span>
                    </div>

                    <div className="profile-info-row">
                        <span className="profile-label">Телефон</span>
                        <span className="profile-value">{user.phone}</span>
                    </div>

                    <div className="profile-info-row">
                        <span className="profile-label">Стать</span>
                        <span className="profile-value">{formatGender(user.gender)}</span>
                    </div>
                </div>

                <button
                    type="button"
                    className="profile-exit-btn"
                    onClick={onExitClick}
                >
                    Вихід
                </button>
            </div>
        </div>;
}

function setActiveCart(emptyCart: ICart) {
    throw new Error("Function not implemented.");
}
