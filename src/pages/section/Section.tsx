import { useEffect, useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import './ui/Section.css';
import ProductCard from "./ui/ProductCard";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/api/CategoryApi";

export default function Section() {
    const {slug, page} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);
    const scrollerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);  
    
    useEffect(() => {
        if(slug) {
            setLoading(true);
            SectionApi
            .getBySlug(slug, Number(page || 1))
            .then(setSection)
            .catch(_ => {
                setSection(undefined);
            })
            .finally(() => setLoading(false));
        }
        else {
            setSection(undefined);
            setLoading(false);
        }
    }, [slug]);





    const scrollLeft = () => {
        if (scrollerRef.current) {
            scrollerRef.current.scrollBy({
                left: -scrollerRef.current.clientWidth,
                behavior: "smooth"
            });
        }
    };

    const scrollRight = () => {
        if (scrollerRef.current) {
            scrollerRef.current.scrollBy({
                left: scrollerRef.current.clientWidth,
                behavior: "smooth"
            });
        }
    };







    return <>
    {isLoading ? <p>Loading...</p>
    : !section ? <p>Not Found</p>
    : <div>{page}
        <div className="page-container">
            <div className="left-block-container">
                <h1>{section.title}</h1>
                <h3>{section.description}</h3>
            </div>

            <div className="right-block-container">
                <div className="other-sections-wrapper">
                    <button
                        type="button"
                        className="scroller-btn"
                        onClick={scrollLeft}
                        aria-label="Scroll left"
                    >
                        &#8249;
                    </button>





                    <div className="other-sections-scroller" ref={scrollerRef}>
                        <div className="other-sections">
                            {categories 
                            .reduce((acc:ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                            .filter(item => item.href != slug)
                            .map(item => <Link key={item.id} className="other-section" to={`/section/${item.href}`}>
                                <img src={item.imageUrl} />
                                <p>{item.subtitle}</p> 
                            </Link>)
                            }
                        </div>
                    </div>

                
                    <button
                        type="button"
                        className="scroller-btn"
                        onClick={scrollRight}
                        aria-label="Scroll right"
                    >
                        &#8250;
                    </button>
                </div>




                <div className="products-container">
                    {section.products.map(p => <ProductCard key={p.id} product={p} />)}
                </div>

                {section.pagination && <div className="products-paginator">
                    {Array.from({ length: section.pagination.totalPages }, (_, i) => <Link to={""}>{i + 1}</Link>

                    )}
                </div>}
            </div>
        </div>
    </div>
    }
</>;
}