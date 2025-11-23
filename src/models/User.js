// src/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // hashed
  createdAt: { type: Date, default: Date.now },
  provider: { type: String, default: 'local' } // 'google' si OAuth
});

module.exports = mongoose.model('User', userSchema);

