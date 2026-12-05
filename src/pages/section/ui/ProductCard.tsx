import { useState } from "react";
import type IProduct from "../../../entities/section/model/IProduct";
import './ProductCard.css';

function formatRatingCount(num: number): string {
    if (num >= 1000) {
        const formatted = (num / 1000).toFixed(1).replace(/\.0$/, "");
        return `${formatted}K`;
    }
    return num.toString();
}

function formatSalesCount(num: number): string {
    if (num >= 1000) {
        return `${Math.floor(num / 1000)}K+`;
    }
    return `${num}+`;
}

function getStarType(rating: number, starIndex: number): "full" | "half" | "empty" {
    const whole = Math.floor(rating);
    const decimal = Math.round((rating - whole) * 10);

    if (starIndex <= whole) {
        return "full";
    }
    if (starIndex === whole + 1) {
        if (decimal >= 8) return "full";
        if (decimal >= 3) return "half";
    }
    return "empty";
}

function StarIcon({ type, id }: { type: "full" | "half" | "empty"; id: string }) {
    const gradientId = `half-grad-${id}`;
    const starPath = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

    return (
        <svg className="star-icon" viewBox="0 0 24 24">
            {type === "half" && (
                <defs>
                    <linearGradient id={gradientId}>
                        <stop offset="50%" stopColor="#e8530f" />
                        <stop offset="50%" stopColor="transparent" />
                    </linearGradient>
                </defs>
            )}
            <path
                d={starPath}
                fill={
                    type === "full"
                        ? "#e8530f"
                        : type === "half"
                        ? `url(#${gradientId})`
                        : "none"
                }
                stroke="#e8530f"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
        </svg>
    );
}








export default function ProductCard({product}:{product:IProduct}) {
    const [selectedVersionId, setSelectedVersionId] = useState<string | undefined>(
        product.versions[0]?.id
    );


    return <div className="product-card">
        <div className="product-card-banner">
            {product.banner && <span>{product.banner}</span>}
        </div>
        <div className="product-card-img">

            {/* <img src={`/mock/${product.imageUrl}`}/> */}
            <img src={`/mock/${product.imageUrl}`} alt={product.title} />

        </div>
        {product.versions.length > 1 && 
        (!product.versions[0].color
        ? <i>{product.versions.length} options</i>
        :<div className="product-card-versions">
            {product.versions.map(v => <div
                key={v.id}

                // className="color-version"
                className={`color-version ${selectedVersionId === v.id ? "selected" : ""}`}


                style={{backgroundColor: v.color || 'transparent'}}

                onClick={() => setSelectedVersionId(v.id)}

            ></div>)}
        </div>)}



        <h3>{product.title}</h3>

        {/* <p>{product.description}</p> */}
        {product.description && <p>{product.description}</p>}


        <div className="product-card-rating">
            <span className="rating-value">{product.rating.toFixed(1)}</span>
            <div className="rating-stars">
                {[1, 2, 3, 4, 5].map(idx => (
                    <StarIcon
                        key={idx}
                        type={getStarType(product.rating, idx)}
                        id={`${product.id}-${idx}`}
                    />
                ))}
            </div>
            <img src="/icons/chevron-down.png" alt="" className="rating-chevron" />
            <span className="rating-count">({formatRatingCount(product.ratingCnt)})</span>
        </div>



        <div className="product-card-sales">
            {formatSalesCount(product.salesCnt)} bought in past month
        </div>


    </div>
}