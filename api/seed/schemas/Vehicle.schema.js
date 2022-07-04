const mongoose = require('mongoose');

const VehicleTypeSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },
  descricao: {
    type: String,
    required: true,
  },

  valor: {
    type: Number,
    required: true,
  },
});

const VehicleType = mongoose.model('VehicleType', VehicleTypeSchema);

const VehicleSchema = new mongoose.Schema({
  nQuadro: {
    type: String,
    required: true,
  },
  tipo: {
    type: mongoose.Types.ObjectId,
    required: true,
  },

  reservada: {
    type: Boolean,
    required: true,
  },
  estado: {
    type: String,
    required: true,
  },
  tempoReservada: {
    type: Number,
    required: true,
  },
  lastPosition: {
    type: Object,
    required: true,
  },
});

const Vehicle = mongoose.model('Vehicle', VehicleSchema);

module.exports = { Vehicle, VehicleType };
