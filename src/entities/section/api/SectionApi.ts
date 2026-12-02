import type ISection from "../model/ISection";

export default class SectionApi {
    static getBySlug(slug: string): Promise<ISection> {
        return new Promise((resolve, reject) => {
            let section = sections.find(s => s.slug == slug);
            setTimeout(
                () => section
                    ? resolve(section) 
                    : reject("slug not found: " + slug),
            600);
        });
    }
}

const sections: ISection[] = [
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