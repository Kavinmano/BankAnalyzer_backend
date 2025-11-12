const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  date: String,
  description: String,
  amount: Number,
  type: String,
  category: String
});

module.exports = mongoose.model('Transaction', transactionSchema);
