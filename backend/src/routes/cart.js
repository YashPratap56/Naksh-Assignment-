const express = require('express');
const router = express.Router();
const { validateBody } = require('../middleware/validate');
const Joi = require('joi');
const products = require('../data/products');

const itemSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().integer().min(1).required()
});

const cartSchema = Joi.object({
  items: Joi.array().items(itemSchema).min(1).required()
});

router.post('/', validateBody(cartSchema), (req, res, next) => {
  try {
    const { items } = req.validatedBody;

    const lineItems = items.map((it) => {
      const product = products.find((p) => p.id === it.productId);
      if (!product) throw { status: 400, message: `Product ${it.productId} not found` };
      if (product.stock < it.quantity) throw { status: 400, message: `Only ${product.stock} units of ${product.name} available` };
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: it.quantity,
        lineTotal: +(product.price * it.quantity).toFixed(2)
      };
    });

    const subtotal = lineItems.reduce((s, l) => s + l.lineTotal, 0);

    res.json({ items: lineItems, subtotal: +subtotal.toFixed(2) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
