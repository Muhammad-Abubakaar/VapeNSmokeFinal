const mongoose = require('mongoose');
const Order = require('./models/Order');
const dotenv = require('dotenv');

dotenv.config();

async function checkLastOrder() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const order = await Order.findOne().sort({ createdAt: -1 });
        console.log('Last Order:', JSON.stringify(order, null, 2));
        mongoose.disconnect();
    } catch (error) {
        console.error(error);
    }
}

checkLastOrder();
