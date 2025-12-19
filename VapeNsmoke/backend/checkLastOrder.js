const mongoose = require('mongoose');
const Order = require('./models/Order');
const dotenv = require('dotenv');

dotenv.config();

async function checkLastOrder() {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/vapensmoke';
        console.log(`Connecting to: ${uri}`);

        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');

        const order = await Order.findOne().sort({ createdAt: -1 });

        if (order) {
            console.log('--- RAW ORDER DUMP ---');
            console.log(JSON.stringify(order.toObject(), null, 2));
            console.log('--- END RAW DUMP ---');

            console.log('\n--- ANALYSIS ---');
            if (order.customerInfo) {
                console.log('order.customerInfo exists.');
                console.log('order.customerInfo type:', typeof order.customerInfo);
                console.log('order.customerInfo keys:', Object.keys(order.customerInfo));
                console.log('Name:', order.customerInfo.name);
            } else {
                console.log('order.customerInfo is MISSING.');
            }
        } else {
            console.log('No orders found.');
        }

        mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
}

checkLastOrder();
