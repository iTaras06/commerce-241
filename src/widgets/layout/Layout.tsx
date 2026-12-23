import { Link,  Outlet } from "react-router-dom";
import './ui/Layout.css';
import { useContext, useEffect, useRef, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";
import { ToastType } from "../../features/toast/model/IToast";
import themeLight from "../../app/ui/ThemeLight";
import themeDark from "../../app/ui/ThemeDark";

export default function Layout(
    {toastQueue, setToastQueue}:
    {toastQueue:IToast[], setToastQueue:React.Dispatch<React.SetStateAction<IToast[]>>}

) {
    const {isBusy, user, activeCart, theme, setTheme} = useContext(AppContext);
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

    const isLight = theme.colorScheme.surface === themeLight.colorScheme.surface;
    const themeSeclectorClick = () => {
        setTheme(isLight ? themeDark : themeLight);
    };
    
    // const themeSeclectorClick = () => {
    //     setTheme(theme.colorScheme.surface == themeLight.colorScheme.surface
    //         ? themeDark : themeLight
    //     )
    // }
    
    return <>


    <header style={{
        color:theme.colorScheme.onTertiary,
        backgroundColor:theme.colorScheme.tertiary}}>
        
        <div className="header-top">


            {/* <Link to="/" className="nav-logo">
                Commerce-241
            </Link> */}


                <span onClick={themeSeclectorClick}
                    style={{
                        backgroundColor: theme.colorScheme.surface, 
                        color: theme.colorScheme.onSurface,
                    }} 
                    className="theme-selector material-symbols-outlined"
                    title={isLight ? "Увімкнути темну тему" : "Увімкнути світлу тему"}>
                    {isLight ? "dark_mode" : "light_mode"}
                </span>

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



{/* CART */}      


            {/* <Link 
                to="/cart" className="nav-cart-link"
                title={activeCart.items.length == 0 
                    ? "Ваш кошик поки що порожній" 
                    : "У кошику " + activeCart.items.length + 
                        " позицій на " + activeCart.price + " грн"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83 0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/></svg>
                <span>{activeCart.items.length}</span>
            </Link> */}


            <Link  
                className="header-item cart-box" to="/cart" 
                title={activeCart.items.length == 0 
                    ? "Ваш кошик поки що порожній" 
                    : "У кошику " + activeCart.items.length + 
                        " позицій на " + activeCart.price + " грн"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" height="28px" width="28px" fill="#ffffff"><path d="M5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83 0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/></svg>
                <span>{activeCart.items.length}</span>




                {/* <div className="cart-icon-wrapper">
                    <span className="cart-count">0</span>
                </div> */}



                {/* <span className="material-symbols-outlined">
                    remove_shopping_cart
                </span> */}
            </Link>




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


    
    <main style={{backgroundColor:theme.colorScheme.surface, color:theme.colorScheme.onSurface}}>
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