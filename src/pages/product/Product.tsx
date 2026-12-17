import { useParams } from 'react-router-dom';
import './ui/Product.css';
import { useContext, useEffect, useState } from 'react';
import type IProduct from '../../entities/section/model/IProduct';
import ProductApi from '../../entities/product/api/ProductApi';
import AppContext from '../../features/context/lib/AppContext';
import { SiteButton } from '../../features/site_button/ui/SiteButton';

export default function Product() {
    const {slug} = useParams();
    const [product, setProduct] = useState<IProduct|undefined>();
    const {isBusy, setBusy} = useContext(AppContext);

    useEffect(() => {
                if (!slug) return;

        setBusy(true);

                setProduct(undefined); // очищаємо попередній товар перед новим завантаженням

        ProductApi.getBySlugOrId(slug)
        .then(setProduct)
        .finally(() => setBusy(false));
    }, [slug]);

    return <>
    <h1>Product {slug}</h1>
    {isBusy ? <b>Завантажуємо дані...</b>
    :!product ? <i>Не знайдено</i>
    :<div className='product-page-container'>
        <div className='product-page-left'>
            <img src={'/mock/' + product.imageUrl} alt={product.id} />
        </div>
        <div className='product-page-right'>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            {product.versions.length > 1 && <div className='pv-container'>
                {product.versions.map(pv => <div className='pv-card' key={pv.id}>
                    <img src={'/mock/' + pv.imageUrl} alt={pv.id} />
                    <p>{pv.titleAddon}</p>
                    <b>{pv.price} грн</b>
                    <SiteButton title='Купити' />
                </div>)}
            </div>}
        </div>        
    </div>
    }
    
    </>;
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