module.exports = function (err, req, res, next) {
  if (err && err.status && err.message) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};
