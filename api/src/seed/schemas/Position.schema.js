const mongoose = require('mongoose');

const PositionSchema = new mongoose.Schema({
  location: {
    type: Array,
    required: true,
  },
  timestamp: {
    type: Date,
    required: true,
  },
  rote: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
});

const Position = mongoose.model('Position', PositionSchema);

module.exports = Position;
