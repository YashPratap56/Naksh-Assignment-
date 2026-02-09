const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const productsRouter = require('./routes/products');
const cartRouter = require('./routes/cart');
const authRouter = require('./routes/auth');
const adminProductsRouter = require('./routes/adminProducts');
const couponRouter = require('./routes/coupon');
const errorHandler = require('./middleware/errorHandler');
const db = require('./db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/products', productsRouter);
app.use('/cart', cartRouter);
app.use('/auth', authRouter);
app.use('/admin/products', adminProductsRouter);
app.use('/coupon', couponRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await db.connect(process.env.MONGO_URI);
  } catch (err) {
    console.warn('MongoDB not connected, running with in-memory data.');
  }
  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
}

start();
