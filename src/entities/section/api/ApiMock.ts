import type ISection from "../model/ISection";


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
                slug:"HP-14",
                versions: [
                    {
                        id: "laptop-1-1",
                        titleAddon: "8GB RAM",
                        // color: "#ddd",
                        price: 39500,
                        stock: 10,
                        imageUrl: "laptop-1.jpg",
                    },
                    {
                        id: "laptop-1-2",
                        titleAddon: "16GB RAM",
                        // color: "#444",
                        price: 41500,
                        stock: 10,
                        imageUrl: "laptop-1.jpg",
                    },
                    {
                        id: "laptop-1-3",
                        titleAddon: "32GB RAM",
                        // color: "#c8a033",
                        price: 45000,
                        stock: 10,
                        imageUrl: "laptop-1.jpg",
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
                        imageUrl: "laptop-2.jpg",
                    },
                    {
                        id: "laptop-2-2",
                        titleAddon: "384GB Storage",
                        // color: "#444",
                        price: 41500,
                        stock: 10,
                        imageUrl: "laptop-2.jpg",
                    },
                    // {
                    //     id: "laptop-2-3",
                    //     titleAddon: "Gold",
                    //     // color: "#c8a033",
                    //     price: 41500,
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
                        price: 40500,
                        stock: 10,
                        imageUrl: "laptop-3.jpg",
                    },
                    {
                        id: "laptop-3-2",
                        titleAddon: "384GB Storage",
                        color: null,
                        price: 41500,
                        stock: 10,
                        imageUrl: "laptop-3.jpg",
                    },
                    {
                        id: "laptop-3-3",
                        titleAddon: "384GB Storage",
                        color: null,
                        price: 42500,
                        stock: 10,
                        imageUrl: "laptop-3.jpg",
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
                        color: "",
                        price: 55500,
                        stock: 10,
                        imageUrl: "laptop-4.jpg",
                    },
                    {
                        id: "laptop-4-2",
                        titleAddon: "384GB Storage",
                        color: "",
                        price: 57500,
                        stock: 10,
                        imageUrl: "laptop-4.jpg",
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
                imageUrl: "kitchen-1-1.jpg",
                title: "Astercook Bamboo Cutting Boards for Kitchen",
                description: "Reversible boards with wood storage stand, juice grooves and easy-grip handles for chopping and charcuterie",
                rating: 4.5,
                ratingCnt: 3900,
                salesCnt: 40000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-1-1", 
                        imageUrl: "kitchen-1-1.jpg", 
                        price: 1000, 
                        stock: 10
                    },
                                        {
                        id: "kitchen-1-2", 
                        imageUrl: "kitchen-1-2.jpg", 
                        price: 1000, 
                        stock: 10
                    }

                ]
            },
            {
                id: "kitchen-2",
                imageUrl: "kitchen-2-1.jpg",
                title: "21 PCS Khaki Mixing Bowls with Lids Set, Stainless Steel Bowls",
                description: "Size 4.5, 4, 3.5, 2.1, 1.5, 1.1 QT for Mixing, Kitchen Bowls with Non-Slip Silicone Base and Grater Attachments",
                rating: 4.8,
                ratingCnt: 5300,
                salesCnt: 10345,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-2-1",
                        titleAddon: "Khaki",
                        color: "#e6cfce",
                        price: 2400,
                        stock: 10,
                        imageUrl: "kitchen-2-1.jpg",
                    },
                    {
                        id: "kitchen-2-2",
                        titleAddon: "Carbon Black",
                        color: "#2e2c2c",
                        price: 2400,
                        stock: 10,
                        imageUrl: "kitchen-2-2.jpg",
                    },
                    {
                        id: "kitchen-2-3",
                        titleAddon: "Colorful",
                        color: "#da5ec6",
                        price: 2400,
                        stock: 10,
                        imageUrl: "kitchen-2-3.jpg",
                    }
                ]
            },
            {
                id: "kitchen-3",
                imageUrl: "kitchen-3.jpg",
                title: "Fullstar Pro Original Vegetable Chopper & Spiralizer, All-in-1 Kitchen Tool",
                description: "Multi-Blade Veggie Chopper, 5-Cup Container Onion & Food Cutter Dicer Spiralizer Dishwasher Safe Kitchen Gadgets & Essentials",
                rating: 4.5,
                ratingCnt: 33900,
                salesCnt: 20222,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-3-1", 
                        imageUrl: "kitchen-3.jpg", 
                        price: 850, 
                        stock: 10
                    }
                ]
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
                versions: [
                    {
                        id: "kitchen-4-1", 
                        imageUrl: "kitchen-4.jpg", 
                        price: 600, 
                        stock: 10
                    }
                ]
            },
            {
                id: "kitchen-5",
                imageUrl: "kitchen-5-1.jpg",
                title: "Astercook Knife Set, 6-Piece Kitchen Knife Set with Block, High Carbon Stainless Steel Ultra Sharp Kitchen Knives, Wood Grain Handle, Dishwasher Safe Knife Block Set, Black, Kitchen Utility Knives",
                rating: 4.7,
                ratingCnt: 1293,
                salesCnt: 20000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-5-1", 
                        imageUrl: "kitchen-5-1.jpg", 
                        price: 850, 
                        stock: 15
                    }
                ]
            },
            {
                id: "kitchen-6",
                imageUrl: "kitchen-6-1.jpg",
                title: "Crock-Pot Portable Electric Lunch Box, Food Warmer, Moonshine Green, 20 oz",
                description: "Portable 20-Oz. Food Warmer, Keeps Food Warm, Tight-Sealing Lid, Detachable Cord",
                rating: 4.6,
                ratingCnt: 14226,
                salesCnt: 30000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-6-1",
                        titleAddon: "Green",
                        color: "#8c9971",
                        price: 1350,
                        stock: 8,
                        imageUrl: "kitchen-6-1.jpg",
                    },
                    {
                        id: "kitchen-6-2",
                        titleAddon: "Faded Blue",
                        color: "#326175",
                        price: 1280,
                        stock: 6,
                        imageUrl: "kitchen-6-2.jpg",
                    },
                    {
                        id: "kitchen-6-3",
                        titleAddon: "Blush Pink",
                        color: "#a87f97",
                        price: 1280,
                        stock: 5,
                        imageUrl: "kitchen-6-3.jpg",
                    }
                ]
            },
            {
                id: "kitchen-7",
                imageUrl: "kitchen-7-1.jpg",
                title: "TrendPlain 16oz Olive Oil Sprayer for Cooking, Silicone Pad, Black | Olive Oil Dispenser Bottle, Oil Dispenser For Kitchen Appliances, Home And Kitchen Essentials, Dual Spray And Pour",
                rating: 4.6,
                ratingCnt: 51877,
                salesCnt: 40000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-7-1", 
                        imageUrl: "kitchen-7-1.jpg", 
                        price: 450, 
                        stock: 30
                    }
                ]
            },
            {
                id: "kitchen-8",
                imageUrl: "kitchen-8-1.jpg",
                title: "Electric Salt and Pepper Grinder Set Automatic Battery Pepper Mill Shakers Adjustable Coarseness, Home and Kitchen Appliances White Elephant Christmas Stocking Gifts for Women Men Mom Dad",
                rating: 4.4,
                ratingCnt: 10485,
                salesCnt: 50000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-8-1", 
                        imageUrl: "kitchen-8-1.jpg", 
                        price: 1170, 
                        stock: 30
                    }
                ]
            },
            {
                id: "kitchen-9",
                imageUrl: "kitchen-9-1.jpg",
                title: "Over the Sink Colander - Strainers and Colanders - Sink Strainer Basket - Expandable Fine Mesh Strainer with Rubber Grip for Veggie, Fruits, Pasta, Home Kitchen Essentials (9.5W x 13.4-21.3L x 3.3H)",
                rating: 4.5,
                ratingCnt: 1183,
                salesCnt: 7000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-9-1", 
                        imageUrl: "kitchen-9-1.jpg", 
                        price: 1300, 
                        stock: 18
                    }
                ]
            },
            {
                id: "kitchen-10",
                imageUrl: "kitchen-10-1.jpg",
                title: "Turelar Immersion Blender Handheld Corded, 1100W 5 in 1 Hand Blender Set",
                description: "Trigger Variable Speed, Emulsion Stick Mixer with Food Processor, Whisk, Frother, for Soup, Puree, Baby Food, Anti-scratch",
                rating: 4.5,
                ratingCnt: 8891,
                salesCnt: 30000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-10-1",
                        titleAddon: "Black",
                        color: "#222020",
                        price: 1530,
                        stock: 20,
                        imageUrl: "kitchen-10-1.jpg",
                    },
                    {
                        id: "kitchen-10-2",
                        titleAddon: "Cyan Blue",
                        color: "#147c80",
                        price: 2430,
                        stock: 11,
                        imageUrl: "kitchen-10-2.jpg",
                    },
                    {
                        id: "kitchen-10-3",
                        titleAddon: "Orange",
                        color: "#b63a0a",
                        price: 2250,
                        stock: 15,
                        imageUrl: "kitchen-10-3.jpg",
                    }
                ]
            },
            {
                id: "kitchen-11",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-12",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            //////////
            {
                id: "kitchen-13",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-14",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-15",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-16",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-17",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-18",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-19",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-20",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-21",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-22",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-23",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-24",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-25",
                imageUrl: "kitchen-7-1.jpg",
                title: "TrendPlain 16oz Olive Oil Sprayer for Cooking, Silicone Pad, Black | Olive Oil Dispenser Bottle, Oil Dispenser For Kitchen Appliances, Home And Kitchen Essentials, Dual Spray And Pour",
                rating: 4.6,
                ratingCnt: 51877,
                salesCnt: 40000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-7-1", 
                        imageUrl: "kitchen-7-1.jpg", 
                        price: 450, 
                        stock: 30
                    }
                ]
            },
            {
                id: "kitchen-26",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-27",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-28",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-29",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-30",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-31",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-32",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-33",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-34",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },
            {
                id: "kitchen-35",
                imageUrl: "kitchen-11-1.jpg",
                title: "Dash Rapid Egg Cooker, Hard Boiled & Poached, Black",
                description: "Electric Egg Poacher, Boiler, Steamer & Omelette Maker Machine, Soft, Medium or Hard Eggs, Automatic Shut-Off, BPA-Free",
                rating: 4.6,
                ratingCnt: 4477,
                salesCnt: 30000,
                banner: "Best seller",
                versions: [
                    {
                        id: "kitchen-11-1", 
                        imageUrl: "kitchen-11-1.jpg", 
                        price: 765, 
                        stock: 25
                    }
                ]
            },
            {
                id: "kitchen-36",
                imageUrl: "kitchen-12-1.jpg",
                title: "21Pcs Pots and Pans Set Non Stick, Nonstick Detachable Handle Cookware Sets",
                description: "Induction Kitchen Cooking Set for Camping/RV/Traveling, Dishwasher/Oven Safe Cookware, House Warming Gift with Frying Pans",
                rating: 4.6,
                ratingCnt: 1426,
                salesCnt: 10000,
                banner: "Amazon's Choice",
                versions: [
                    {
                        id: "kitchen-12-1", 
                        imageUrl: "kitchen-12-1.jpg", 
                        price: 3150, 
                        stock: 8
                    }
                ]
            },


        ]
    },
];
export default sections;