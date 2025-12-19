const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const dotenv = require('dotenv');

dotenv.config();

async function checkDb() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/foodordering', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');

        const count = await MenuItem.countDocuments();
        console.log(`Total Items: ${count}`);

        const items = await MenuItem.find({});
        console.log('Items:', JSON.stringify(items, null, 2));

        mongoose.disconnect();
    } catch (error) {
        console.error(error);
    }
}

checkDb();
