import type ICart from "../model/ICart";

export default class CartService {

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