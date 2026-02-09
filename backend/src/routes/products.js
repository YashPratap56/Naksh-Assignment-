const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const inMemory = require('../data/products');
let Product;
try { Product = require('../models/Product'); } catch (e) { Product = null; }

function isMongoConnected() {
  return Product && mongoose.connection.readyState === 1;
}

function buildFilter(q) {
  const filter = {};
  if (q.q) filter.name = new RegExp(q.q, 'i');
  if (q.category) filter.category = q.category;
  if (q.minPrice) filter.price = Object.assign(filter.price || {}, { $gte: Number(q.minPrice) });
  if (q.maxPrice) filter.price = Object.assign(filter.price || {}, { $lte: Number(q.maxPrice) });
  return filter;
}

router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 12, sort } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    if (isMongoConnected()) {
      const filter = buildFilter(req.query);
      const query = Product.find(filter).skip(skip).limit(Number(limit));
      if (sort) query.sort(sort);
      const [items, total] = await Promise.all([query.exec(), Product.countDocuments(filter)]);
      return res.json({ items, total, page: Number(page), limit: Number(limit) });
    }

    let items = inMemory.slice();
    if (req.query.q) items = items.filter(p => p.name.toLowerCase().includes(req.query.q.toLowerCase()));
    if (req.query.category) items = items.filter(p => p.category === req.query.category);
    if (req.query.minPrice) items = items.filter(p => p.price >= Number(req.query.minPrice));
    if (req.query.maxPrice) items = items.filter(p => p.price <= Number(req.query.maxPrice));
    const total = items.length;
    if (req.query.sort) {
      const s = req.query.sort;
      if (s === 'price_asc') items.sort((a,b)=>a.price-b.price);
      if (s === 'price_desc') items.sort((a,b)=>b.price-a.price);
      if (s === 'rating_desc') items.sort((a,b)=>b.rating - a.rating);
    }
    const paged = items.slice(skip, skip + Number(limit));
    res.json({ items: paged, total, page: Number(page), limit: Number(limit) });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (isMongoConnected()) {
      const p = await Product.findById(req.params.id);
      if (!p) return res.status(404).json({ error: 'Product not found' });
      return res.json(p);
    }
    const p = inMemory.find((x) => x.id === req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) { next(err); }
});

router.get('/:id/recommendations', async (req, res, next) => {
  try {
    if (isMongoConnected()) {
      const p = await Product.findById(req.params.id);
      if (!p) return res.status(404).json({ error: 'Product not found' });
      const items = await Product.find({ category: p.category, _id: { $ne: p._id } }).limit(6);
      return res.json(items);
    }
    const p = inMemory.find((x) => x.id === req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    const items = inMemory.filter(x => x.category === p.category && x.id !== p.id).slice(0,6);
    res.json(items);
  } catch (err) { next(err); }
});

module.exports = router;
