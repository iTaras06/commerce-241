import type ISection from "../model/ISection";

export default class SectionApi {
    static #cache:Record<string,ISection> = {};

    static getBySlug(slug: string): Promise<ISection> {
        return new Promise((resolve, reject) => {
            if(SectionApi.#cache[slug]) {
                resolve(SectionApi.#cache[slug]);
            }
            else {
                let section = sections.find(s => s.slug == slug);
                setTimeout(
                    section
                    ? () => {SectionApi.#cache[slug] = section; resolve(section);} 
                    : () => reject("slug not found: " + slug),
                600);
            }
        });
    }
}

const sections: ISection[] = [
    {
        id: "s-2",
        slug: "laptops",
        title: "Laptops",
        description: "The best for cooking",
        products: [
            {
                id: "laptop-1",
                imageUrl: "laptop-1.jpg",
                title: "HP 14\" Laptop, Intel N150,256GB Storage(128GB+128GB SSD),1TB Cloud Storage",
                description: "1 Year Office 365, 2027 Edition, Copilot AI PC for Student & Office, Wi-Fi 6, Long Battery Life, Lightweight, Windows 11 Home",
                rating: 4.2,
                ratingCnt: 21,
                salesCnt: 40000,
                banner: "Overall Pick",
                versions: [
                    {
                        id: "laptop-1-1",
                        titleAddon: "256GB Storage",
                        // color: "#ddd",
                        price: 39500,
                        stock: 10,
                    },
                    {
                        id: "laptop-1-2",
                        titleAddon: "384GB Storage",
                        // color: "#444",
                        price: 41500,
                        stock: 10,
                    },
                    {
                        id: "laptop-1-3",
                        titleAddon: "Gold",
                        // color: "#c8a033",
                        price: 2499,
                        stock: 10,
                    }
                ]
            },
            {
                id: "laptop-2",
                imageUrl: "laptop-2.jpg",
                title: "Lenovo 15.6\" Laptop, Intel N150 Processor, 128GB SSD+1TB Cloud Storage, FHD",
                description: "8GB LPDDR5, Office 365, 2027 Edition, Copilot AI PC for Students, 5in1 Docking Hub, Long Battery Life, Grey, Windows 11 Home",
                rating: 4.7,
                ratingCnt: 60,
                salesCnt: 500,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "laptop-2-1",
                        titleAddon: "256GB Storage",
                        // color: "#ddd",
                        price: 41500,
                        stock: 10,
                    },
                    {
                        id: "laptop-2-2",
                        titleAddon: "384GB Storage",
                        // color: "#444",
                        price: 41500,
                        stock: 10,
                    },
                    // {
                    //     id: "laptop-2-3",
                    //     titleAddon: "Gold",
                    //     // color: "#c8a033",
                    //     price: 2499,
                    //     stock: 10,
                    // }
                ]
            },
            {
                id: "laptop-3",
                imageUrl: "laptop-3.jpg",
                title: "HP Laptop 2027, Office 365, 128GB UFS+1TB Cloud Storage, Intel 4-Core CPU",
                description: "Windows 11 Home, AI Copilot, 14\" LED Display, WiFi 6, Ultra Light & Thin, All-Day Power Portable PC for Students & Office",
                rating: 4.3,
                ratingCnt: 737,
                salesCnt: 300,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "laptop-3-1",
                        titleAddon: "256GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                    },
                    {
                        id: "laptop-3-2",
                        titleAddon: "384GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                    },
                    {
                        id: "laptop-3-3",
                        titleAddon: "384GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                    }
                ]
            },
            {
                id: "laptop-4",
                imageUrl: "laptop-4.jpg",
                title: "Lenovo 2027 Essential 15.6\" FHD Laptop, Intel CPU, 8GB DDR5, 128GB Storage",
                description: "1TB Cloud Storage, Office 365, Copilot AI, WiFi 6, USB-C, Anti-Glare Screen, Work & Study, Windows 11",
                rating: 4.5,
                ratingCnt: 1983,
                salesCnt: 500,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "laptop-4-1",
                        titleAddon: "256GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                    },
                    {
                        id: "laptop-4-2",
                        titleAddon: "384GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                    },
                    // {
                    //     id: "laptop-4-3",
                    //     titleAddon: "384GB Storage",
                    //     color: null,
                    //     price: 41500,
                    //     stock: 10,
                    // }
                ]
            },
        ]
    },
    {
        id: "s-1",
        slug: "kitchen",
        title: "Kitchen",
        description: "The best for cooking",
        products: [
            {
                id: "kitchen-1",
                imageUrl: "kitchen-1.jpg",
                title: "Astercook Bamboo Cutting Boards for Kitchen",
                description: "Reversible boards with wood storage stand, juice grooves and easy-grip handles for chopping and charcuterie.",
                rating: 4.5,
                ratingCnt: 3900,
                salesCnt: 40000,
                banner: "Best seller",
                versions: []
            },
            {
                id: "kitchen-2",
                imageUrl: "kitchen-2.jpg",
                title: "Mixing Bowls with Airtight Lids Set, 26PCS Stainless Steel Khaki Bowls with Grater Attachments, Non-Slip Bottoms & Kitchen Gadgets Set, Size 7, 4, 2.5, 2.0,1.5, 1QT, Great for Mixing & Serving",
                rating: 4.8,
                ratingCnt: 5300,
                salesCnt: 10345,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-2-1",
                        titleAddon: "Silver",
                        color: "#ddd",
                        price: 2499,
                        stock: 10,
                    },
                    {
                        id: "kitchen-2-2",
                        titleAddon: "Graphite",
                        color: "#444",
                        price: 2499,
                        stock: 10,
                    },
                    {
                        id: "kitchen-2-3",
                        titleAddon: "Gold",
                        color: "#c8a033",
                        price: 2499,
                        stock: 10,
                    }
                ]
            },
            {
                id: "kitchen-3",
                imageUrl: "kitchen-3.jpg",
                title: "Mueller Pro-Series 10-in-1, 8 Blade Vegetable Chopper, Onion Mincer, Cutter, Dicer, Egg Slicer with Container, French Fry Cutter Potatoe Slicer, Home Essentials & Kitchen Gadgets, Salad Chopper",
                rating: 4.5,
                ratingCnt: 33900,
                salesCnt: 20222,
                banner: "Best seller",
                versions: []
            },
            {
                id: "kitchen-4",
                imageUrl: "kitchen-4.jpg",
                title: "Cisily Sponge Holder for Kitchen Sink, Sink Organizer with Brush Holder",
                description: "Black Kitchen Countertop Organizers and Storage Essentials, Rustproof 304 Stainless Steel",
                rating: 4.6,
                ratingCnt: 15900,
                salesCnt: 30000,
                banner: "Overall Pick",
                versions: []
            },
        ]
    }
];