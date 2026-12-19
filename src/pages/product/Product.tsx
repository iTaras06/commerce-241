import { useNavigate, useParams } from 'react-router-dom';
import './ui/Product.css';
import { useContext, useEffect, useState } from 'react';
import type IProduct from '../../entities/section/model/IProduct';
import ProductApi from '../../entities/product/api/ProductApi';
import AppContext from '../../features/context/lib/AppContext';
import { ButtonTypes, SiteButton } from '../../features/site_button/ui/SiteButton';
import type IProductVersion from '../../entities/section/model/IProductVersion';

export default function Product() {
    const {slug} = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<IProduct|undefined>();
    const {isBusy, setBusy, cartService} = useContext(AppContext);
    const [selectedVersion, setSelectedVersion] = useState(0);

    useEffect(() => {
        setBusy(true);
        ProductApi.getBySlugOrId(slug!)
        .then(setProduct)
        .finally(() => setBusy(false));
    }, []);

    const buyClick = (pv:IProductVersion) => {
        cartService.addProductVersion(pv);
    };

    return isBusy
    ? <b>Завантажуємо дані...</b>

    :!product ? <i>Не знайдено</i>
    :<div className='product-page-container'>
        <div className='product-page-left'>
            <img src={'/mock/' + product.versions[selectedVersion].imageUrl} alt={product.id} />
        </div>
        <div className='product-page-right'>
            <h2 className='product-title'>{product.title}</h2>
            <p className='product-description'>{product.description}</p>

            {product.versions.length === 1 ? (
                    <div className='product-single-version'>
                        <b className='product-single-price'>{product.versions[0].price} грн</b>
                        {cartService.isInCart(product.versions[0])
                            ? <SiteButton
                                buttonType={ButtonTypes.secondary}
                                title='У кошик'
                                className='product-single-button'
                                action={() => navigate("/cart")}
                            />
                            : <SiteButton
                                title='Купити'
                                className='product-single-button'
                                action={() => buyClick(product.versions[0])}
                            />
                        }
                    </div>
            )

            : product.versions.length > 1 ? <div className='pv-container'>
                {product.versions.map((pv,i) => <div className={'pv-card' + (i == selectedVersion ? ' pv-card-selected' : '')} key={pv.id}>
                    <img src={'/mock/' + pv.imageUrl} alt={pv.id} onClick={() => setSelectedVersion(i)}/>
                    <p>{pv.titleAddon}</p>
                    <b>{pv.price} грн</b>
                    {cartService.isInCart(pv)
                    ?<SiteButton buttonType={ButtonTypes.secondary}
                        title='У кошик' 
                        className='pv-button'
                        action={() => navigate("/cart")}/>
                    :<SiteButton 
                        title='Купити' 
                        className='pv-button'
                        action={() => buyClick(pv)}/>}
                </div>)}
            </div> : null}
        </div>        
    </div>;
}
    



/*
Задача: забезпечити показ лоадера на час завантаження
По завершенню вивести або назву товару або "не знайдено"
Для випробування в ручному режимі поміняти слаг в адресі
*/

/*
Схеми передачі даних між сторінками:
 - внутрішня: передача об'єкту застосунку за посиланням
    "+" швидкість
    "-" відсутність "історії" переходів
 - зовнішня: формування посилання з параметрами в адресі
    "-" потреба додаткового запиту
    "+" існування "самостійного" посилання
*/