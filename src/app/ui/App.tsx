import { useEffect, useState } from "react";
import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import type ICart from "../../entities/cart/model/ICart";
import CartService from "../../entities/cart/lib/CartService";
import Modal from  "./Modal";
import type IModal from "../../features/modal/model/IModal";
import themeLight from "./ThemeLight";
import type ITheme from "../../features/theme/model/ITheme";

export default function App() {
  const [user, setUser] = useState<IUser|undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);
  const [cart, setCart] = useState<ICart>(CartService.emptyCart);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);

  const addToast = (toast:IToast):void => {
    if(!toast.id) {
      toast.id = Math.random();
    }
    if(toast.isUrgent) {
      setToastQueue([toast, ...toastQueue]);
    }
    else {
      setToastQueue([...toastQueue, toast]);
    }
  };
  const [modal, setModal] = useState<IModal>();
  const [theme, setTheme] = useState<ITheme>(themeLight);


  // при запуску застосунку перевіряємо наявність збережених
  // локальних даних та відновлюємо їх
  useEffect(() => {
    try { setUser(UserService.loadLocal()); }
    catch { UserService.deleteLocal(); }

    try { setCart(CartService.loadLocal() || CartService.emptyCart); }
    catch { CartService.deleteLocal(); }


    return () => {
      // console.log("Exit and save ", cart);
      // alert("Exit and save " + JSON.stringify(cart));

      // CartService.saveLocal(cart);
    };
  }, []);

  useEffect(() => {
    CartService.saveLocal(cart);
  }, [cart]);

  const cartService = new CartService(cart, setCart);

  return <AppContext.Provider value={{theme, setTheme, showModal:setModal, cartService, activeCart:cart, setActiveCart:setCart, addToast, isBusy, setBusy, user, setUser}}>
    <Router toastQueue={toastQueue}  setToastQueue={setToastQueue} />
    {modal && <Modal modal={modal} setModal={setModal}/>}
    
  </AppContext.Provider>;
}