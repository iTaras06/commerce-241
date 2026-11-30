import type ICategory from "../model/ICategory";
export default class CategoryApi {

    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>((resolve, reject) => {
            setTimeout(() => {resolve(categories)}, 600);
        }); 
    }
}

const categories: ICategory[] = [
    {
        title: "Explore electronics deals",
        items: [
            {
                imageUrl: "/mock/1-1.jpg",
                subtitle: "Laptops",
                href: ""
            },
            {
                imageUrl: "/mock/1-2.jpg",
                subtitle: "Hare drives",
                href: ""
            },
            {
                imageUrl: "/mock/1-3.jpg",
                subtitle: "Cameras",
                href: ""
            },
            {
                imageUrl: "/mock/1-4.jpg",
                subtitle: "Video games",
                href: ""
            }

        ]
    }
];