require('dotenv').config();
const mongoose = require('mongoose');
var { faker } = require('@faker-js/faker');
const User = require('./schemas/User.schema');
const userData = require('./data/User.data');
const vehicleTypesData = require('./data/Vehicle.data');
const { Vehicle, VehicleType } = require('./schemas/Vehicle.schema');
const Wallet = require('./schemas/Wallet.schema');

const NUMBER_WALLETS = 3;
const NUMBER_VEHICLES = 10;

mongoose
  .connect(process.env.CONNECTION_STRING)
  .then(() => console.log('Connected...'))
  .catch((err) => console.log(err));

const seedDB = async () => {
  /*  Create Vehicle */
  await VehicleType.deleteMany({});
  await Vehicle.deleteMany({});
  for (const vt of vehicleTypesData) {
    const vhtype = await VehicleType.create(vt);
    const vehiclesData = [];

    for (i = 0; i < NUMBER_VEHICLES; i++) {
      const coordinates = faker.address.nearbyGPSCoordinate([30, 20]);
      const vehicle = {
        nQuadro: faker.random.alphaNumeric(10),
        reservada: false,
        estado: 'Disponível',
        tempoReservada: faker.random.numeric(2),
        lastPosition: {
          type: 'Point',
          coordinates: coordinates.map((str) => {
            return Number(str);
          }),
        },
      };
      vehiclesData.push(vehicle);
    }
    for (const v of vehiclesData) {
      v.tipo = vhtype._id;
      const vehicle = await Vehicle.create(v);

      console.log(vehicle);
    }
  }

  /*  Create User && Wallets*/
  await Wallet.deleteMany({});
  await User.deleteMany({});
  for (const user of userData) {
    const userInserted = await User.create(user);
    const wallets = [];
    for (i = 0; i < NUMBER_WALLETS; i++) {
      const wallet = {
        name: faker.random.word(),
        cardNumber: faker.random.numeric(16),
        validDate: `${faker.random.numeric(2)}/${faker.random.numeric(2)}`,
        cvc: faker.random.numeric(3),
        user: userInserted._id,
        value: faker.random.numeric(20),
        default: false,
      };
      wallets.push(wallet);
    }
    await Wallet.insertMany(wallets);
  }
};

seedDB().then(() => {
  mongoose.connection.close();
});
