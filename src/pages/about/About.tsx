import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ButtonTypes, SiteButton } from "../../features/site_button/ui/SiteButton";
import AppContext from "../../features/context/lib/AppContext";
import { ToastType } from "../../features/toast/model/IToast";

export default function About() {
    const {addToast} = useContext(AppContext);
    const navigate = useNavigate();

    const onPrimaryClick = () => {
        // addToast({
        //     message: "Default toast " + Math.random(),
        // });

        addToast({
            title: "Кошик",
            message: "Товар додано до кошика. Натисніть, щоб перейти",
            type: ToastType.info,
            interval: 5,
            action: () => navigate("/cart"),
        });
    };

    const onSecondaryClick = () => {
        addToast({
            title: "Оголошення",
            message: "Залишилося менше 3 одиниць товару на складі",
            type: ToastType.warning,
            interval: 6,
        });
    };

    const onDangerClick = () => {
        addToast({
            title: "Автентифікація",
            message: "Термін дії сесії вичерпано. Увійдіть повторно",
            type: ToastType.error,
            isUrgent: true,
            action: () => navigate("/auth"),
        });
    };

    return <>
    <h1>ITSTEP University</h1>
    <SiteButton action={onPrimaryClick} buttonType={ButtonTypes.primary} title="Primary (Кошик)" />
    <SiteButton action={onSecondaryClick} buttonType={ButtonTypes.secondary} title="Secondary (Оголошення)" />
    <SiteButton action={onDangerClick} buttonType={ButtonTypes.danger} title="Danger (Автентифікація)" />
    <SiteButton buttonType={ButtonTypes.disabled} title="Disabled" />
    </>;
}