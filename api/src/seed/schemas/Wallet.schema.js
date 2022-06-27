const mongoose = require('mongoose');

const WalletSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  cardNumber: {
    type: Number,
    required: true,
  },

  validDate: {
    type: String,
    required: true,
  },
  cvc: {
    type: Number,
    required: true,
  },
  user: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
  default: {
    type: Boolean,
    required: true,
  },
});

const Wallet = mongoose.model('Wallet', WalletSchema);

module.exports = Wallet;
