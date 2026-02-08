const db = require('../db');
const Product = require('../models/Product');
const products = require('../data/products');
const dotenv = require('dotenv');

dotenv.config();

async function run() {
  try {
    await db.connect(process.env.MONGO_URI);
    console.log('Seeding products...');
    for (const p of products) {
      const exists = await Product.findOne({ name: p.name });
      if (!exists) {
        const payload = { ...p };
        if (payload.id) delete payload.id;
        await Product.create(payload);
      }
    }
    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
