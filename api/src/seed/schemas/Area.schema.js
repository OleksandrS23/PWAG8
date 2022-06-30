const mongoose = require('mongoose');

const AreaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  polygon: {
    type: Object,
    required: true,
  },
});

const Area = mongoose.model('Area', AreaSchema);

module.exports = Area;
