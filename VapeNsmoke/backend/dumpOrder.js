const { MongoClient } = require('mongodb');
const fs = require('fs');

async function dump() {
    const uri = 'mongodb://localhost:27017';
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db('foodordering'); // defaulting to what we know works
        const col = db.collection('orders');

        const docs = await col.find().sort({ createdAt: -1 }).limit(1).toArray();

        fs.writeFileSync('last_order.json', JSON.stringify(docs, null, 2));
        console.log('Dumped to last_order.json');

    } catch (err) {
        console.log(err);
    } finally {
        await client.close();
    }
}

dump();
