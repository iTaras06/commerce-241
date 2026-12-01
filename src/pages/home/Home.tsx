import { useEffect, useState } from "react";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";
import { Link } from "react-router-dom";
import './ui/Home.css';

export default function Home() {
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    return <>
    <h2>Вітаємо у крамниці!</h2>



    <div className="category-container">
    {categories.map((ctg) => <div key={ctg.id} className="category-block">


        <Link to="" className="category-title">
            <span>{ctg.title}</span>
            {/* <span className="category-arrow">&#8250;</span> */}
            <span className="category-arrow">{"\u276F"}</span>
        </Link>
        

        {/* <h2><span>{ctg.title}</span> <span>{"\u276F"}</span></h2> */}
        


        {ctg.items.map(item => 
        <div key={item.id} className="category-item">
            <Link to={`/section/${item.href}`}>
                <img src={item.imageUrl}/>
                <span>{item.subtitle}</span>
            </Link>
        </div>)}
    </div>)}




    </div>
    </>;
}
