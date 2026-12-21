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
            // console.log("Start loading", slug, Number(page || 1));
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
    }, [slug, page]);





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







    const getPaginationItems = (currentPage: number, totalPages: number): (number | string)[] => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        if (currentPage <= 2) {
            return [1, 2, 3, '...', totalPages];
        }
        if (currentPage === 3) {
            return [1, 2, 3, 4, '...', totalPages];
        }
        if (currentPage === totalPages - 2) {
            return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }
        if (currentPage >= totalPages - 1) {
            return [1, '...', totalPages - 2, totalPages - 1, totalPages];
        }
        return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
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
                    {(section.pagination?.page ?? 1) == 1
                    ? <span className="material-symbols-outlined paginator-prev-link paginator-prev-disabled">arrow_back_ios</span>
                    :<Link to={`/section/${section.slug}/${(section.pagination?.page ?? 2) - 1}`} className="paginator-prev-link">
                        <span className="material-symbols-outlined">arrow_back_ios</span>
                    </Link>
                    }

                    
                    {/* {Array.from({ length: section.pagination.totalPages }, (_, i) => i+1 == section.pagination?.page
                    ? <span key={i} className="paginator-page-link paginator-link-active">{i+1}</span>
                    :<Link className={"paginator-page-link"} 
                            to={`/section/${section.slug}/${i + 1}`} key={i}>{i + 1}</Link>
                    )} */}


                    {getPaginationItems(section.pagination.page ?? 1, section.pagination.totalPages).map((item, i) =>
                        item === '...' ? (
                            <span key={`dots-${i}`} className="paginator-dots">...</span>
                        ) : item === section.pagination?.page ? (
                            <span key={item} className="paginator-page-link paginator-link-active">{item}</span>
                        ) : (
                            <Link
                                key={item}
                                className="paginator-page-link"
                                to={`/section/${section.slug}/${item}`}
                            >
                                {item}
                            </Link>
                        )
                    )}











                    {/* {(section.pagination?.page ?? 1) == 1
                    ? <span className="paginator-page-link paginator-link-active">1</span>
                    : <Link className={"paginator-page-link"} 
                            to={`/section/${section.slug}`}>1</Link>
                    }
                    {(section.pagination?.page ?? 1) > 3 && 
                        <span className="paginator-ellipsis">...</span>}
                    
                    {(section.pagination?.page ?? 1) > 2  && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/${(section.pagination?.page ?? 2) - 1}`}>{(section.pagination?.page ?? 2) - 1}</Link>
                    }

                    {(section.pagination?.page ?? 1) >= 2 && (section.pagination?.page ?? 1) < section.pagination.totalPages && 
                        <span className="paginator-page-link paginator-link-active">{(section.pagination?.page ?? 1)}</span>}

                    {(section.pagination?.page ?? 1) < section.pagination.totalPages - 1 && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/${(section.pagination?.page ?? 1) + 1}`}>{(section.pagination?.page ?? 1) + 1}</Link>
                    }

                    {(section.pagination?.page ?? 1) == 1 && section.pagination.totalPages >= 3 && <Link className={"paginator-page-link"} 
                        to={`/section/${section.slug}/3`}>3</Link>}

                    {(section.pagination?.page ?? 1) < section.pagination.totalPages - 2 && 
                        <span className="paginator-ellipsis">...</span>}
                    
                    {(section.pagination?.page ?? 1) == section.pagination?.totalPages
                    ? <span className="paginator-page-link paginator-link-active">{section.pagination?.totalPages}</span>
                    : <Link className={"paginator-page-link"} 
                            to={`/section/${section.slug}/${section.pagination?.totalPages}`}>{section.pagination?.totalPages}</Link>
                    } */}






















                    {(section.pagination?.page ?? 1) == section.pagination?.totalPages
                    ? <span className="material-symbols-outlined paginator-next-link paginator-prev-disabled">arrow_forward_ios</span>
                    :<Link to={`/section/${section.slug}/${(section.pagination?.page ?? 1) + 1}`} className="paginator-next-link">
                        <span className="material-symbols-outlined">arrow_forward_ios</span>
                    </Link>
                    }





                    {/* <Link to="" className="paginator-next-link">
                        <span className="material-symbols-outlined">arrow_forward_ios</span>
                    </Link> */}
                </div>}
            </div>
        </div>
    </div>
    }
</>;
}