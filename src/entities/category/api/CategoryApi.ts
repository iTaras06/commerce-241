import type ICategory from "../model/ICategory";

export default class CategoryApi {
    static #cache: ICategory[] | null = null;

    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>((resolve, reject) => {
            if(CategoryApi.#cache != null) {
                resolve(CategoryApi.#cache);
            }
            else {
                setTimeout(() => {
                    CategoryApi.#cache = categories;
                    resolve(CategoryApi.#cache)
                }, 600);
            }
        });
    }
}

const categories: ICategory[] = [
    {
        id: "1",
        title: "Explore electronics deals",
        items: [
            {
                id: "1-1",
                imageUrl: "/mock/1-1.jpg",
                subtitle: "Laptops",
                href: "laptops"
            },
            {
                id: "1-2",
                imageUrl: "/mock/1-2.jpg",
                subtitle: "Hare drives",
                href: "hard-drives"
            },
            {
                id: "1-3",
                imageUrl: "/mock/1-3.jpg",
                subtitle: "Cameras",
                href: "cameras"
            },
            {
                id: "1-4",
                imageUrl: "/mock/1-4.jpg",
                subtitle: "Video games",
                href: "video-games"
            }

        ]
    },
    {
        id: "2",
        title: "Gear up to get fit",
        items: [
            {
                id: "2-1",
                imageUrl: "/mock/2-1.jpg",
                subtitle: "Clothing",
                href: "clothing"
            },
            {
                id: "2-2",
                imageUrl: "/mock/2-2.jpg",
                subtitle: "Deals",
                href: "deals"
            },
            {
                id: "2-3",
                imageUrl: "/mock/2-3.jpg",
                subtitle: "Equipment",
                href: "equipment"
            },
            {
                id: "2-4",
                imageUrl: "/mock/2-4.jpg",
                subtitle: "Trackers",
                href: "trackers"
            }

        ]
    },
    {
        id: "3",
        title: "Fantastic Finds for Home",
        items: [
            {
                id: "3-1",
                imageUrl: "/mock/3-1.jpg",
                subtitle: "Kitchen",
                href: "kitchen"
            },
            {
                id: "3-2",
                imageUrl: "/mock/3-2.jpg",
                subtitle: "Home Decor",
                href: "home-decor"
            },
            {
                id: "3-3",
                imageUrl: "/mock/3-3.jpg",
                subtitle: "Dining",
                href: "dining"
            },
            {
                id: "3-4",
                imageUrl: "/mock/3-4.jpg",
                subtitle: "Smart Home",
                href: "smart-home"
            }

        ]
    },

    {
        id: "4",
        title: "Save on kitchen needs",
        items: [
            {
                id: "4-1",
                imageUrl: "/mock/4-1.jpg",
                subtitle: "Cookware",
                href: "cookware"
            },
            {
                id: "4-2",
                imageUrl: "/mock/4-2.jpg",
                subtitle: "Storage",
                href: "storage"
            },
            {
                id: "4-3",
                imageUrl: "/mock/4-3.jpg",
                subtitle: "Coffee & Tea",
                href: "coffee-tea"
            },
            {
                id: "4-4",
                imageUrl: "/mock/4-4.jpg",
                subtitle: "Dinnerware",
                href: "dinnerware"
            }

        ]
    },
    {
        id: "5",
        title: "Video games & accessories",
        items: [
            {
                id: "5-1",
                imageUrl: "/mock/5-1.jpg",
                subtitle: "Xbox controllers",
                href: "xbox-controllers"
            },
            {
                id: "5-2",
                imageUrl: "/mock/5-2.jpg",
                subtitle: "Nintendo",
                href: "nintendo"
            },
            {
                id: "5-3",
                imageUrl: "/mock/5-3.jpg",
                subtitle: "VR headsets",
                href: "vr-headsets"
            },
            {
                id: "5-4",
                imageUrl: "/mock/5-4.jpg",
                subtitle: "PS5 accessories",
                href: "ps5-accessories"
            }

        ]
    },
    {
        id: "6",
        title: "Handpicked home theater",
        items: [
            {
                id: "6-1",
                imageUrl: "/mock/6-1.jpg",
                subtitle: "Televisions",
                href: "televisions"
            },
            {
                id: "6-2",
                imageUrl: "/mock/6-2.jpg",
                subtitle: "Speakers",
                href: "speakers"
            },
            {
                id: "6-3",
                imageUrl: "/mock/6-3.jpg",
                subtitle: "Soundbars",
                href: "soundbars"
            },
            {
                id: "6-4",
                imageUrl: "/mock/6-4.jpg",
                subtitle: "Projectors",
                href: "projectors"
            }
        ]
    }
];