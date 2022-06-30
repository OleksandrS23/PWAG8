const mongoose = require('mongoose');

const RoteSchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true,
  },
  month: {
    type: Number,
    required: true,
  },
  day: {
    type: Number,
    required: true,
  },
  cost: {
    type: Number,
    required: true,
  },
  distance: {
    type: Number,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  finish_flag: {
    type: Boolean,
    required: true,
  },
  finalDateRote: {
    type: Date,
    required: true,
  },
  initialDateRote: {
    type: Date,
    required: true,
  },
  user: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  vehicle: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
});

const Rote = mongoose.model('Rote', RoteSchema);

module.exports = Rote;
