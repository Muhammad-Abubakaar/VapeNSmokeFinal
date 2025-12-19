const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem'); // Reusing MenuItem model for products
const dotenv = require('dotenv');

dotenv.config();

const products = [
    // --- Mod Kits ---
    {
        name: 'Voopoo Drag 4 Kit',
        description: 'The Voopoo Drag 4 is a powerful dual 18650 mod kit featuring the UFORCE-L Tank. known for its distinct wood and resin design.',
        price: 16500,
        category: 'Mod Kits',
        image: 'https://tse2.mm.bing.net/th?q=Voopoo+Drag+4+Kit+Gunmetal+Forest',
        available: true
    },
    {
        name: 'GeekVape L200 (Aegis Legend 2)',
        description: 'Smaller and lighter, the GeekVape L200 leaps with pride and honor. 200W output, IP68 rating water & dust resistance.',
        price: 18500,
        category: 'Mod Kits',
        image: 'https://tse2.mm.bing.net/th?q=GeekVape+L200+Aegis+Legend+2+Kit+Black',
        available: true
    },

    // --- Pod Kits ---
    {
        name: 'Vaporesso XROS 3 Pod Kit',
        description: 'The XROS 3 is the new best pod in XROS family, representing the best balance of aesthetics and performance.',
        price: 6990,
        category: 'Pod Kits',
        image: 'https://tse2.mm.bing.net/th?q=Vaporesso+XROS+3+Pod+Kit+Black',
        available: true
    },
    {
        name: 'Voopoo Vmate i3',
        description: 'Super lightweight and compact pod system with upgraded leak-proof cartridges. Perfect for daily use.',
        price: 5290,
        category: 'Pod Kits',
        image: 'https://tse2.mm.bing.net/th?q=Voopoo+Vmate+Infinity+Edition+Dark+Grey',
        available: true
    },
    {
        name: 'Oxva Xlim Pro',
        description: 'The Pro edition of the famous Xlim series. Better battery, RGB light, and top fill cartridges.',
        price: 8490,
        category: 'Pod Kits',
        image: 'https://tse2.mm.bing.net/th?q=Oxva+Xlim+Pro+Kit+Black+Gold',
        available: true
    },

    // --- E-Liquids (Salt Nic) ---
    {
        name: 'Tokyo Pineapple Peach (Salt)',
        description: 'A cooling blast of sweet pineapple and peaches. 30ml bottle, perfect for pod systems.',
        price: 3190,
        category: 'E-Liquids (Salt Nic)',
        image: 'https://tse2.mm.bing.net/th?q=Tokyo+Pineapple+Peach+Salt+Nic+E-Liquid',
        available: true
    },
    {
        name: 'VGOD Lush Ice (Salt)',
        description: 'The famous signature watermelon candy flavor with a fresh breeze of menthol. 30ml.',
        price: 3500,
        category: 'E-Liquids (Salt Nic)',
        image: 'https://tse2.mm.bing.net/th?q=VGOD+Lush+Ice+Salt+Nic+Bottle',
        available: true
    },
    {
        name: 'BLVK Grape (Salt)',
        description: 'Indulge in the dark and juicy taste of purple grapes with a hint of coolness. 30ml.',
        price: 3200,
        category: 'E-Liquids (Salt Nic)',
        image: 'https://tse2.mm.bing.net/th?q=BLVK+Unicorn+Grape+Salt+Nic',
        available: true
    },

    // --- Disposables ---
    {
        name: 'Elf Bar BC5000',
        description: '5000 puffs of pure flavor. Rechargeable 650mAh battery and dual coil technology.',
        price: 2500,
        category: 'Disposables',
        image: 'https://tse2.mm.bing.net/th?q=Elf+Bar+BC5000+Strawberry+Kiwi',
        available: true
    },

    // --- E-Liquids (Freebase) ---
    {
        name: 'Skwezed Green Apple (Freebase)',
        description: 'Crisp and sweet green apple flavor. 60ml bottle, 3mg nicotine.',
        price: 3800,
        category: 'E-Liquids (Freebase)',
        image: 'https://tse2.mm.bing.net/th?q=Skwezed+Green+Apple+Freebase+E-Liquid',
        available: true
    },
    {
        name: 'Vapetasia Killer Kustard (Freebase)',
        description: 'An enchanting mix of vanilla and custard, reaching the perfect balance of sweet and savory.',
        price: 4200,
        category: 'E-Liquids (Freebase)',
        image: 'https://tse2.mm.bing.net/th?q=Vapetasia+Killer+Kustard+100ml',
        available: true
    },

    // --- Coils & Pods ---
    {
        name: 'Vaporesso XROS Series Pods (Pack of 4)',
        description: 'Replacement pods for XROS 3, XROS Mini, etc. 0.8ohm or 0.6ohm mesh coils.',
        price: 3200,
        category: 'Coils & Pods',
        image: 'https://tse2.mm.bing.net/th?q=Vaporesso+XROS+Replacement+Pods+pack',
        available: true
    },
    {
        name: 'Voopoo PNP Coils (Pack of 5)',
        description: 'Compatible with Drag series, Vinci series, and Argus series. VM1, VM5, etc.',
        price: 3500,
        category: 'Coils & Pods',
        image: 'https://tse2.mm.bing.net/th?q=Voopoo+PNP+Coils+VM1',
        available: true
    },

    // --- Accessories ---
    {
        name: 'Nitecore i2 Charger',
        description: 'Universal smart charger for 18650, 21700 and other batteries. Fast charging.',
        price: 3500,
        category: 'Accessories',
        image: 'https://tse2.mm.bing.net/th?q=Nitecore+i2+Intellicharger+New+Version',
        available: true
    },
    {
        name: 'Cotton Bacon Prime',
        description: 'The best cotton for rebuildable atomizers. High absorption and heat resistance.',
        price: 1200,
        category: 'Accessories',
        image: 'https://tse2.mm.bing.net/th?q=Cotton+Bacon+Prime+By+Wick+N+Vape',
        available: true
    }
];

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');

        // Optional: Clear existing items
        console.log('Clearing existing menu items...');
        await MenuItem.deleteMany({});

        console.log('Seeding new products...');
        await MenuItem.insertMany(products);

        console.log('Products seeded successfully!');
        mongoose.disconnect();
        console.log('Done.');
    } catch (error) {
        console.error('Error seeding products:', error);
        process.exit(1);
    }
}

seedProducts();
