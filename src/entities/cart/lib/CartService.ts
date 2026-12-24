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
    
    
        static deleteLocal():void {
            window.localStorage.removeItem(
                CartService.#cartKey
            );
        }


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