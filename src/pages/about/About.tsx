import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ButtonTypes, SiteButton } from "../../features/site_button/ui/SiteButton";
import AppContext from "../../features/context/lib/AppContext";

export default function About() {

    const {showModal, addToast} = useContext(AppContext);

    const navigate = useNavigate();

    const onPrimaryClick = () => {

        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima doloremque error quam fuga adipisci molestiae ex tempora dolorem assumenda. Repellendus maiores porro ipsam hic tempore nisi minima minus quam nulla.",
            isCancellable: true,
        })

    };

    const onSecondaryClick = () => {

        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima doloremque error quam fuga adipisci molestiae ex tempora dolorem assumenda. Repellendus maiores porro ipsam hic tempore nisi minima minus quam nulla.",
            buttons: [
                {title: "Придбати", type: ButtonTypes.primary, action: () => {addToast({message: "Замовлення оформлене"})}},
                {title: "Відкласти", type: ButtonTypes.secondary},
            ]
        })
    };

    const onDangerClick = () => {
        showModal({
            title: "This is modal title mean the headliner",
            message: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima doloremque error quam fuga adipisci molestiae ex tempora dolorem assumenda. Repellendus maiores porro ipsam hic tempore nisi minima minus quam nulla.",
            buttons: [
                <SiteButton title="Замовити"/>,
                <SiteButton title="Додати" buttonType={ButtonTypes.danger}
                action={ () => {addToast({message: "Додано"})}} />,  
            ]
        })
    };




    const onMixedClick = () => {
        showModal({
            title: "Змішаний режим кнопок",
            message: "У цьому діалозі поєднано IModalButton, SiteButton, клікабельну картинку та іконку.",
            isCancellable: true,
            buttons: [
                { title: "Придбати", type: ButtonTypes.primary, action: () => {addToast({ message: "Натиснуто IModalButton: Придбати" });},},
                <SiteButton title="Скасувати" buttonType={ButtonTypes.secondary}
                    action={() => {addToast({ message: "Натиснуто SiteButton: Скасувати" });}}/>,
                <img src="/mock/img1.jpg" alt="Підтвердити" title="Натисніть, щоб підтвердити"
                    className="app-modal-img-btn" onClick={() => {addToast({ message: "Натиснуто картинку" });}}/>,
                <span className="material-symbols-outlined app-modal-icon-btn" 
                    title="Додати в улюблене" onClick={() => {addToast({ message: "Додано в улюблене" });}}>favorite</span>,
            ],
        });
    };





    return <>
    <h1>ITSTEP University</h1>
    <SiteButton action={onPrimaryClick} buttonType={ButtonTypes.primary} title="Primary" />
    <SiteButton action={onSecondaryClick} buttonType={ButtonTypes.secondary} title="Secondary" />
    <SiteButton action={onDangerClick} buttonType={ButtonTypes.danger} title="Danger" />
    <SiteButton buttonType={ButtonTypes.disabled} title="Disabled" />
    <SiteButton action={onMixedClick} buttonType={ButtonTypes.primary} title="Mixed + Image" />
    </>;
}