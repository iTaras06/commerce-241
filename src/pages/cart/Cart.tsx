import { useContext } from 'react';
import './ui/Cart.css';
import AppContext from '../../features/context/lib/AppContext';

export default function Cart() {
    const {activeCart} = useContext(AppContext);

    return <>
    <h1>Мій кошик</h1>
    {activeCart.items.length == 0
    ? <h2>Ви поки що не додали товарів до кошику</h2>
    : <div className='cart-page-container'>
        <div className='cart-content'>
            <div className='cart-content-title'>
                <div className='cart-col-1'>Товар</div>
                <div className='cart-col-2'>Деталі</div>
                <div className='cart-col-3'>Ціна</div>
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
                <div className='cart-col-3'>Ціна</div>
                <div className='cart-col-4'>Кількість</div>
                <div className='cart-col-5'>Вартість</div>
                <div className='cart-col-6'></div>
            </div>)}
        </div>
        <div className='cart-summary'></div>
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
*/