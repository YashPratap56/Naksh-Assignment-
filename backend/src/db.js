const mongoose = require('mongoose');
const debug = require('debug')('app:db');

async function connect(uri) {
  if (!uri) {
    debug('No MONGO_URI provided; skipping MongoDB connection (using in-memory fallback).');
    return null;
  }
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    debug('Connected to MongoDB');
    return mongoose.connection;
  } catch (err) {
    debug('MongoDB connection error', err);
    throw err;
  }
}

module.exports = { connect };
