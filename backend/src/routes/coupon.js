const express = require('express');
const router = express.Router();

const coupons = {
  SAVE10: { type: 'percent', value: 10, minOrder: 999 },
  FLAT200: { type: 'flat', value: 200, minOrder: 1499 },
  WELCOME50: { type: 'percent', value: 5, minOrder: 0 },
  NAKSH500: { type: 'flat', value: 500, minOrder: 2999 }
};

router.post('/validate', (req, res) => {
  const { code, subtotal } = req.body;
  if (!code || subtotal === undefined) {
    return res.status(400).json({ error: 'Code and subtotal are required' });
  }

  const coupon = coupons[code.toUpperCase()];
  if (!coupon) return res.status(404).json({ error: 'Invalid coupon code' });
  if (subtotal < coupon.minOrder) {
    return res.status(400).json({ error: `Minimum order of ₹${coupon.minOrder} required` });
  }

  const discount = coupon.type === 'percent'
    ? Math.round(subtotal * coupon.value / 100)
    : coupon.value;

  res.json({ code: code.toUpperCase(), discount, type: coupon.type, value: coupon.value });
});

module.exports = router;
