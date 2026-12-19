import Base64 from "../../../shared/base64/Base64";
import type IProductVersion from "../../section/model/IProductVersion";
import type ICart from "../model/ICart";

export default class CartService {
    cart: ICart;
    setCart: React.Dispatch<React.SetStateAction<ICart>>;

    constructor(cart:ICart, setCart:React.Dispatch<React.SetStateAction<ICart>>){
        this.cart = cart;
        this.setCart = setCart;
    }

    isInCart(pv:IProductVersion):boolean {
        return !!this.cart.items.find(i => i.productVersion.id == pv.id);
    }

    addProductVersion(pv:IProductVersion):boolean {
        if(this.isInCart(pv)) return false;
        const newCart:ICart = {
            ...this.cart,
            items: [
                ...this.cart.items,
                {
                    id: Math.random().toString(),
                    productVersion: pv,
                    quantity: 1,
                    price: pv.price,
                }
            ],
        }
        CartService.calcPrices(newCart);

        this.setCart(newCart);
        return true;

    };

     static #cartKey:string = "cart-241";
    
        static saveLocal(cart:ICart):void {
            window.localStorage.setItem(
                CartService.#cartKey,
                Base64.encode(JSON.stringify(cart))
            );
        }



        static loadLocal(): ICart | undefined {
            const cart = window.localStorage.getItem(
                CartService.#cartKey
            );
            if (cart == null) return undefined;

            try {
                return JSON.parse(Base64.decode(cart));
            }
            catch (err) {
                console.error("CartService: помилка читання збереженого кошика", err);
                CartService.deleteLocal();
                return undefined;
            }
        }
    
        // static loadLocal():ICart | undefined {
        //     const cartData = window.localStorage.getItem(
        //         CartService.#cartKey
        //     );
        //     if(cartData == null) return undefined;
    
    
        //     try {
        //         const user: ICart = JSON.parse(Base64.decode(cartData));
        //         const expTime = Number(user?.token?.exp);
        //         const now = Date.now();
    
        //         const bufferMs = 10 * 1000;
    
        //         if (!expTime || Number.isNaN(expTime) || expTime - bufferMs <= now) {
        //             console.warn("UserService: токен недійсний або термін його дії добігає кінця. Збережені дані видалено.", {
        //                 exp: expTime,
        //                 now,
        //                 remainingSec: Math.round((expTime - now) / 1000)
        //             });
        //             CartService.deleteLocal();
        //             return undefined;
        //         }
    
        //         console.log(`UserService: токен дійсний (залишилось ~${Math.round((expTime - now) / 1000)} сек.)`);
        //         return user;
        //     }
        //     catch (err) {
        //         console.error("UserService: помилка читання збережених даних", err);
        //         CartService.deleteLocal();
        //         return undefined;
        //     }
        // }
    
        static deleteLocal():void {
            window.localStorage.removeItem(
                CartService.#cartKey
            );
        }











    // static calcPrices(cart:ICart) {
    //      // будь-яка зміна кошику потребує перерахунку усіх цін в своєму складі

    //         let cartPrice = 0;
    //         for(let ci of cart.items) {

    //             let ciPrice = 0;
    //             if(ci.quantity > 2) {
                    
    //                 ciPrice = ci.productVersion.price * ci.quantity * 0.9;
    //             }
    //             else {
    //                 ciPrice = ci.productVersion.price * ci.quantity;
    //             }
    //             ci.price = ciPrice;
    //             cartPrice += ciPrice;

    //         }
            
    //         cart.price = cartPrice;

    // }

    static calcPrices(cart: ICart) {
        // будь-яка зміна кошику потребує перерахунку усіх цін в своєму складі
        let cartPrice = 0;

        for (let ci of cart.items) {
            const discountedCount = Math.floor(ci.quantity / 3);
            const fullPriceCount = ci.quantity - discountedCount;
            const ciPrice = ci.productVersion.price * (fullPriceCount + discountedCount * 0.5);

            ci.price = ciPrice;
            cartPrice += ciPrice;
        }

        cart.price = cartPrice;
    }



    static get emptyCart():ICart {
        return {
            id: "0",
            closedAt: null,
            openedAt: "",
            closeStatus: null,
            items: [],
            price: 0,
        };
    }
}