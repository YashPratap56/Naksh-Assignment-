const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, requireAdmin } = require('../middleware/auth');

router.post('/', auth(true), requireAdmin, async (req, res, next) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.json(p);
  } catch (err) { next(err); }
});

router.put('/:id', auth(true), requireAdmin, async (req, res, next) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) { next(err); }
});

router.delete('/:id', auth(true), requireAdmin, async (req, res, next) => {
  try {
    const r = await Product.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
});

module.exports = router;
