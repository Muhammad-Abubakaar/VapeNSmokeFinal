const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Owner = require('./models/Owner');

dotenv.config();

async function createManager() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    const username = 'admin@gmail.com';
    const password = '123';

    // Check if user exists
    let owner = await Owner.findOne({ email: username });

    if (owner) {
      console.log(`User '${username}' already exists. Updating password...`);
      owner.password = await bcrypt.hash(password, 10);
      await owner.save();
      console.log('Password updated successfully.');
    } else {
      console.log(`Creating new user '${username}'...`);
      const hashedPassword = await bcrypt.hash(password, 10);
      owner = new Owner({
        email: username,
        password: hashedPassword
      });
      await owner.save();
      console.log('User created successfully.');
    }

    mongoose.disconnect();
    console.log('Done.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createManager();
