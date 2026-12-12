import { Link,  Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useRef, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";
import { ToastType } from "../../features/toast/model/IToast";

export default function Layout(
    {toastQueue, setToastQueue}:
    {toastQueue:IToast[], setToastQueue:React.Dispatch<React.SetStateAction<IToast[]>>}

) {
    const {isBusy, user} = useContext(AppContext);
    const [shownToast, setShownToast] = useState<IToast|undefined>();
    const timerRef = useRef<number | undefined>(undefined);


    const closeToast = (toastId?: number) => {
        if (timerRef.current !== undefined) {
            window.clearTimeout(timerRef.current);
            timerRef.current = undefined;
        }
        setToastQueue((prev) => prev.filter(t => t.id !== toastId));
        setShownToast(undefined);
    };

    const onToastClick = () => {
        if (!shownToast) return;
        shownToast.action?.();
        closeToast(shownToast.id);
    };







//    useEffect(() => {
//         // console.log(toastQueue, shownToast);
//         if(toastQueue.length > 0) {
//             if(!shownToast) {
//                 let toast = toastQueue[0];
//                 setShownToast(toast);
//                 setTimeout(
//                     () => {
//                         setToastQueue((prev) => prev.filter(t => t.id != toast.id));
//                         setShownToast(undefined);
//                     }, 
//                     (toast.interval ?? 3) * 1000
//                 );
//             }
//         }
//     }, [toastQueue]);



    useEffect(() => {
        if (toastQueue.length > 0 && !shownToast) {
            const toast = toastQueue[0];
            setShownToast(toast);
            timerRef.current = window.setTimeout(
                () => closeToast(toast.id),
                (toast.interval ?? 3) * 1000
            );
        }
    }, [toastQueue, shownToast]);


    const getToastType = (toast: IToast): ToastType => {
        if (toast.type) return toast.type;
        return toast.isUrgent ? ToastType.error : ToastType.info;
    };

    const getToastIcon = (type: ToastType): string => {
        switch (type) {
            case ToastType.warning: return "warning";
            case ToastType.error:   return "error";
            case ToastType.info:
            default:                return "info";
        }
    };

    const currentToastType = shownToast ? getToastType(shownToast) : ToastType.info;
    
    return <>


    <header>
        
        <div className="header-top">


            {/* <div className="logo">
                Commerce-241
            </div> */}

            <Link to="/" className="header-item logo-box">
                <span className="logo-text">Commerce-241</span>
            </Link>




            <button type="button" className="header-item">
                <div className="text-stack">
                    <span className="sub-text">Deliver to</span>
                    <span className="main-text">Ukraine</span>
                </div>
            </button>





            {/* <div className="search">
                <input type="text" placeholder="Search..."/>
            </div> */}


            <div className="search-bar">
                <button type="button" className="search-category-btn">
                    All <span className="arrow-down">▼</span>
                </button>
                <input type="text" className="search-input" 
                    placeholder="Search Commerce-241"/>
                <button type="button" className="search-submit-btn">
                    &#128269;&#xFE0E;
                </button>
            </div>



            <div className="header-item hover-dropdown-trigger">
                <span className="main-text">EN</span>
                <span className="arrow-down">▼</span>
                <div className="hover-dropdown">
                    <div className="dropdown-item">🇺🇸 English - EN</div>
                    <div className="dropdown-item">🇺🇦 Українська - UA</div>
                </div>
            </div>

{/* HOME */}

            {/* <Link className="nav-link" to="/" title="Домашня сторінка">
                <span className="material-symbols-outlined">home</span>
            </Link> */}


            <Link className="header-item" to="/" title="Домашня сторінка">
                <span className="material-symbols-outlined">home</span>
            </Link>

            {/* <div className="header-item hover-dropdown-trigger text-stack">
                <span className="sub-text">Hello, sign in</span>
                <span className="main-text">
                    Account &amp; Lists <span className="arrow-down">▼</span>
                </span>
                <div className="hover-dropdown account-menu">
                    <div className="dropdown-header">Your Account</div>
                    <Link to="/orders" className="dropdown-link">Orders</Link>
                    <Link to="/wishlist" className="dropdown-link">
                        Your Lists
                    </Link>
                </div>
            </div> */}


{/* ABOUT */}

            {/* <Link className="nav-link" to="/about" title="Про нас">
                <span className="material-symbols-outlined">chat_info</span>
            </Link> */}


            <Link className="header-item" to="/about" title="Про нас">
                <span className="material-symbols-outlined">
                    chat_info
                </span>
            </Link>

            {/* <Link to="/orders" className="header-item text-stack">
                <span className="sub-text">Returns</span>
                <span className="main-text">&amp; Orders</span>
            </Link> */}


{/* CONTACT */}

            {/* <Link className="nav-link" to="/contact" title="Наші контакти">
                <span className="material-symbols-outlined">person_pin_circle</span>
            </Link> */}


            <Link className="header-item" to="/contact" title="Наші контакти">
                <span className="material-symbols-outlined">
                    person_pin_circle
                </span>
            </Link>
            


{/* CART */}           
            <Link  className="header-item cart-box" to="/cart" title="Нумо купувати!">
                {/* <div className="cart-icon-wrapper">
                    <span className="cart-count">0</span>
                    <span className="cart-icon">🛒</span>
                </div>
                <span className="main-text">Cart</span> */}
                <span className="material-symbols-outlined">
                    remove_shopping_cart
                </span>
            </Link>


{/* AUTH */}

            {/* {user
            ?<Link className="nav-link" to="/profile" title="Мій профіль">
                <img src={user.imageUrl} alt='User' className="nav-user-avatar" />
            </Link>
            :<Link className="nav-link" to="/auth" title="Вхід до сайту">
                <span className="material-symbols-outlined">account_circle</span>
            </Link>} */}


            {user
            ?<Link className="header-item" to="/profile" title="Мій профіль">
                <img src={user.imageUrl} alt='User' className="nav-user-avatar"/>
            </Link>
            :<Link  className="header-item" to="/auth" title="Вхід до кабінету">
                <span className="material-symbols-outlined">account_circle</span>
            </Link>}


        </div>



        <nav className="header-bottom">
            <button type="button" className="header-item nav-all">
                <span className="burger-icon">☰</span>
                <span className="main-text">All</span>
            </button>

            <Link to="/prime-video" className="header-item">
                Prime Video
            </Link>

            <Link to="/customer-service" className="header-item">
                Customer Service
            </Link>

            <Link to="/cyber-monday" className="header-item">
                Cyber Monday
            </Link>

            <Link to="/registry" className="header-item">
                Registry
            </Link>

            <Link to="/gift-cards" className="header-item">
                Gift Cards
            </Link>

            <Link to="/sell" className="header-item">
                Sell
            </Link>
        </nav>

    </header>


    
    <main>
        <Outlet />
    </main>



    {/* <footer>
        Розробка комерційних додатків,
        &copy; ITSTEP, KN-P-241, 2026
    </footer> */}


    <footer>
        <button
            type="button"
            className="back-to-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                Back to top
        </button>

        <div className="footer-main">
            <div className="footer-links">
                    <Link to="/customer-service">Customer Service</Link>
                    <Link to="/about">About Commerce-241</Link>
                    <Link to="/conditions">Conditions of Use</Link>
                    <Link to="/privacy">Privacy Notice</Link>
                    <Link to="/health-privacy">
                        Consumer Health Data Privacy Disclosure</Link>
                    <Link to="/ads-privacy" className="ads-privacy-link">
                        Your Ads Privacy Choices
                        <span className="privacy-badge">✓ ✕</span>
                    </Link>
            </div>

            <div className="footer-copyright">
                Розробка комерційних додатків, &copy; ITSTEP, KN-P-241, 2026
                        
                    --{toastQueue.length}--  

            </div>
        </div>

    </footer>


    {isBusy && <div className="busy-wrapper">
        <div className="busy-content">Loading...</div>
    </div>}

    {/* {shownToast && <div className="toaster-container">
        <div className={"toast-view toast-view-" + (shownToast.isUrgent ? "urgent" : "normal")}>{shownToast.message}</div>
    </div>} */}



    {shownToast && <div className="toaster-container">
        <div 
            className={
                `toast-view toast-view-${currentToastType}` +
                (shownToast.action ? " toast-view-clickable" : "")
            }
            onClick={onToastClick}
            title={shownToast.action ? "Натисніть, щоб перейти" : "Натисніть, щоб закрити"}>

            <div className="toast-header">
                <span className="material-symbols-outlined toast-icon">
                    {getToastIcon(currentToastType)}
                </span>
                <span className="toast-title">
                    {shownToast.title ?? "Повідомлення"}
                </span>
                <span className="toast-close">✕</span>
            </div>
            
            <div className="toast-body">
                {shownToast.message}
            </div>

        </div>
    </div>}

    </>;
}