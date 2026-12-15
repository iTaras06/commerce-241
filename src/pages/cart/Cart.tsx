import { useContext } from 'react';
import './ui/Cart.css';
import AppContext from '../../features/context/lib/AppContext';
import type ICartItem from '../../entities/cart/model/ICartItem';
import CartSerice from '../../entities/cart/lib/CartService';
import type ICart from '../../entities/cart/model/ICart';
import { SiteButton } from '../../features/site_button/ui/SiteButton';

const FREE_DELIVERY_THRESHOLD = 5000;

export default function Cart() {
    const {activeCart, setActiveCart} = useContext(AppContext);

    const decClick = (ci:ICartItem) => {
        if(ci.quantity <= 1) return;
        let newCart = {...activeCart};
        newCart.items.find(item => item.id == ci.id)!.quantity--;
        CartSerice.calcPrices(newCart);
        setActiveCart(newCart);
    };

    const incClick = (ci:ICartItem) => {
        if(ci.quantity >= ci.productVersion.stock) return;
        let newCart = {...activeCart};
        newCart.items.find(item => item.id == ci.id)!.quantity++;
        CartSerice.calcPrices(newCart);
        setActiveCart(newCart);
    };

    const delClick = (ci:ICartItem) => {
        if(confirm("Ви точно хочете видали з кошику цю позицію?")) {
            let newCart:ICart = {
                ...activeCart,
                items: activeCart.items.filter(item => item.id != ci.id)
            };
            CartSerice.calcPrices(newCart);
            setActiveCart(newCart);
        }
    };

    const fullPrice = activeCart.items.reduce(
        (acc, ci) => acc + ci.quantity * ci.productVersion.price,
        0
    );

    const totalQuantity = activeCart.items.reduce(
        (acc, ci) => acc + ci.quantity,
        0
    );

    // Базова доставка: 80 грн + 35 грн за кожну одиницю товару
    const calculatedDelivery = 80 + totalQuantity * 35;
    const isFreeDelivery = activeCart.price >= FREE_DELIVERY_THRESHOLD;
    const deliveryPrice = isFreeDelivery ? 0 : calculatedDelivery;
    const finalPrice = activeCart.price + deliveryPrice;


    return <>
    <h1>Мій кошик</h1>
    {activeCart.items.length == 0
    ? <h2>Ви поки що не додали товарів до кошику</h2>
    : <div className='cart-page-container'>
        <div className='cart-content'>
            <div className='cart-content-title'>
                <div className='cart-col-1'>Товар</div>
                <div className='cart-col-2'>Деталі</div>
                <div className='cart-col-3'>Ціна, грн</div>
                <div className='cart-col-4'>Кількість</div>
                <div className='cart-col-5'>Вартість</div>
                <div className='cart-col-6'></div>
            </div>
            {activeCart.items.map(ci => <div key={ci.id} className='cart-item-row'>
                <div className='cart-col-1'>
                    <img src={'/mock/' + ci.productVersion.imageUrl} alt={ci.id} />
                </div>
                <div className='cart-col-2'>
                    <h3>
                        {ci.productVersion.product?.title} 
                        {ci.productVersion.titleAddon}
                    </h3>
                    <p>
                        {ci.productVersion.product?.description} 
                        {ci.productVersion.descriptionAddon}
                    </p>
                </div>
                <div className='cart-col-3'>
                    {ci.productVersion.price}
                </div>
                <div className='cart-col-4'>
                    <div onClick={() => decClick(ci)} className={'quantity-button quantity-button-' + (ci.quantity <= 1 ? 'disabled' : 'enabled')}>-</div>
                    <div className='quantity'>{ci.quantity}</div>
                    <div onClick={() => incClick(ci)} className={'quantity-button quantity-button-' + (ci.quantity >= ci.productVersion.stock ? 'disabled' : 'enabled')}>+</div>
                </div>
                <div className='cart-col-5'>
                    {(ci.price < ci.productVersion.price * ci.quantity) && <s className='strike-price'>
                        {ci.productVersion.price * ci.quantity}
                    </s>}
                    {ci.price}
                </div>
                <div className='cart-col-6'>
                    <span 
                        onClick={() => delClick(ci)}
                        title="видалити замовлення" 
                        className="material-symbols-outlined remove-cart-item"
                    >delete_forever</span>
                </div>
            </div>)}
        </div>


        <div className='cart-summary'>
            <h3>Ваше замовлення</h3>
            <div className='cart-summary-row cart-summary-subtotal'>
                <span>Повна вартість ({totalQuantity} шт.)</span> 
                <span>{fullPrice} грн</span>
            </div>

            {fullPrice > activeCart.price && (
            <div className='cart-summary-row cart-summary-discount'>
                <span>Знижка за акцією</span> 
                <span>{fullPrice - activeCart.price} грн</span>
            </div>)}

            <div className='cart-summary-row cart-summary-total'>
                <span>Разом зі знижкою</span> 
                <span>{activeCart.price} грн</span>
            </div>

            <div className='cart-summary-row cart-summary-delivery'>
                <span>Доставка</span> 
                <span className='delivery-value'>
                    {isFreeDelivery ? (
                        <>
                            <s className='delivery-strike'>{calculatedDelivery} грн</s>
                            <span className='delivery-free'>Безкоштовно</span>
                        </>
                    ) : (
                        `${calculatedDelivery} грн`
                    )}
                </span>
            </div>

            {!isFreeDelivery ? (
                <div className='cart-summary-hint'>
                    Додайте товарів ще на <b>{FREE_DELIVERY_THRESHOLD - activeCart.price} грн</b> для безкоштовної доставки
                </div>
            ) : (
                <div className='cart-summary-hint cart-summary-hint-success'>
                    Ви заощадили {calculatedDelivery} грн на доставці!
                </div>
            )}

            <div className='cart-summary-divider'></div>

            <div className='cart-summary-row cart-summary-price'>
                <span>До сплати</span> 
                <span>{finalPrice} грн</span>
            </div>

            <SiteButton
                title='Оформити замовлення' className='cart-checkout-btn' />
        </div>
      </div>
    }
    </>;
}

/*
Кошик споживача: взаємодія користувача та товарів
Традиційно є два режими роботи з кошиком:
- авторизований з взаємодією з АРІ
- неавторизований зі збереженням локально

User <>--> Cart <>--> CartItem ---> ProductVersion

Cart {                  | CartItem {           
    id                  |   id         
    userId              |   cartId             
    openedAt            |   productVersionId               
    closedAt            |   quantity               
    closeStatus         |   price                  
    price               | }              
}                       |       
0-9abcdef
10 11 12 ... 19 1a 1b .. 1f 20 21 .. 29 2a .. 2f 30..
90 91 .. 99 9a .. 9f a0 .. a9 aa ab .. af b0 b1 .. b9 ba .. bf c0..
f0 f1 .. fe ff 100    

Д.З. Стилізувати блок "cart summary"
Закласти логіку розрахунку вартості доставки за кількістю
товарів - чим більше позицій тим більша доставка. 
Але при загальній сумі замовлення більшою за граничне значення
доставка безкоштовна, що також виводиться із "закресленням"
*/