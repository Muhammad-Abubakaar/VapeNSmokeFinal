const { MongoClient } = require('mongodb');

async function checkRaw() {
    const uri = 'mongodb://localhost:27017';
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log('Connected correctly to server');
        const db = client.db('foodordering');
        const col = db.collection('orders');

        const docs = await col.find().sort({ createdAt: -1 }).limit(1).toArray();

        console.log('--- CUSTOMER INFO ---');
        if (docs.length > 0) {
            console.log(JSON.stringify(docs[0].customerInfo, null, 2));
        } else {
            console.log('No docs found');
        }
        console.log('--- END ---');

    } catch (err) {
        console.log(err.stack);
    } finally {
        await client.close();
    }
}

checkRaw();
