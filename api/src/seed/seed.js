require('dotenv').config();
const mongoose = require('mongoose');
var { faker } = require('@faker-js/faker');
//Schema
const User = require('./schemas/User.schema');
const { Vehicle, VehicleType } = require('./schemas/Vehicle.schema');
const Wallet = require('./schemas/Wallet.schema');
const Rote = require('./schemas/Rote.schema');
const Position = require('./schemas/Position.schema');
const Area = require('./schemas/Area.schema');
//Data
const getUsers = require('./data/User.data');
const vehicleTypesData = require('./data/Vehicle.data');
const getLocations = require('./data/Locations.data');
const getAreas = require('./data/Area.data');
//Firebase
const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

const NUMBER_USERS = 10;
const NUMBER_WALLETS = 3;
const NUMBER_VEHICLES = 10;
const NUMBER_ROTES = 100;
const NUMBER_POSITIONS = 10;
const MAX_LOCATIONS = 10;
const NUMBER_AREAS = 10;

/*var firebaseConfig = {
  apiKey: process.env.apiKey,
  authDomain: 'fir-auth-dcb9f.firebaseapp.com',
  projectId: process.env.project_id,
  storageBucket: 'fir-auth-dcb9f.appspot.com',
  messagingSenderId: '793102669717',
  appId: process.env.apiApp,
};
//initialize Firebase
initializeApp(firebaseConfig);*/

mongoose
  .connect(process.env.CONNECTION_STRING)
  .then(() => {
    console.log('Connected...');
    seedDB().then(() => {
      console.log('Closed...');
      mongoose.connection.close();
    });
  })
  .catch((err) => console.log(err));

const seedDB = async () => {
  /*  Create Vehicle && VehicleTypes*/
  await VehicleType.deleteMany({});
  await Vehicle.deleteMany({});
  console.log('------------     Inserting Vehicles     ------------');
  for (const vt of vehicleTypesData) {
    const vhtype = await VehicleType.create(vt);
    const vehiclesData = [];

    for (a = 0; a < NUMBER_VEHICLES; a++) {
      const coordinates = faker.address.nearbyGPSCoordinate([40, -8]);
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
    }
  }
  console.log('------------     Vehicles Inserted      ------------');

  /*  Create User && Wallets*/
  console.log('------------ Inserting Users && Wallets ------------');

  await Wallet.deleteMany({});
  await User.deleteMany({});

  const userData = getUsers(NUMBER_USERS);
  for (const user of userData) {
    // const auth = getAuth();
    // const userFB = await createUserWithEmailAndPassword(
    //   auth,
    //   user.email,
    //   user.password,
    // )
    //   .then(async (userCredential) => {
    //     const userfromFB = userCredential.user;
    //     const token = await user.getIdToken();

    //     user.myHash = userfromFB.uid
    //     return { token: token };
    //   })
    //   .catch((error) => {
    //     const errorCode = error.code;
    //     const errorMessage = error.message;
    //   });

    const userInserted = await User.create(user);

    const wallets = [];
    for (b = 0; b < NUMBER_WALLETS; b++) {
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
  console.log('------------  Users && Wallets Inserted ------------');

  /* Create Rotes */

  console.log('------------       Inserting Rotes      ------------');

  await Rote.deleteMany({});
  const users = await User.find({});
  const vehicles = await Vehicle.find({});
  const Rotes = [];
  for (c = 0; c < NUMBER_ROTES; c++) {
    const rote = {
      year: faker.date
        .between('2022-01-01T00:00:00.000Z', '2022-06-29T00:00:00.000Z')
        .getFullYear(),
      month:
        faker.date
          .between('2022-01-01T00:00:00.000Z', '2022-06-29T00:00:00.000Z')
          .getMonth() + 1,
      day: faker.date
        .between('2022-01-01T00:00:00.000Z', '2022-06-29T00:00:00.000Z')
        .getDay(),
      cost: faker.random.numeric(2),
      distance: faker.random.numeric(5),
      duration: faker.random.numeric(5),
      finish_flag: true,
      finalDateRote: faker.date.between(
        '2022-01-01T00:00:00.000Z',
        '2022-06-29T00:00:00.000Z',
      ),
      initialDateRote: faker.date.between(
        '2022-01-01T00:00:00.000Z',
        '2022-06-29T00:00:00.000Z',
      ),
      user: users[Math.floor(Math.random() * users.length)]._id,
      vehicle: vehicles[Math.floor(Math.random() * vehicles.length)]._id,
    };
    Rotes.push(rote);
  }
  await Rote.insertMany(Rotes);
  console.log('------------       Rotes Inserted       ------------');

  /* Create Positions */
  console.log('------------     Inserting Positions    ------------');
  await Position.deleteMany({});
  const rotes = await Rote.find({});
  const Positions = [];
  for (d = 0; d < NUMBER_POSITIONS; d++) {
    const position = {
      location: getLocations(Math.floor(Math.random() * MAX_LOCATIONS) + 1),
      timestamp: faker.date.between(
        '2022-01-01T00:00:00.000Z',
        '2022-06-29T00:00:00.000Z',
      ),
      rote: rotes[Math.floor(Math.random() * rotes.length)]._id,
    };
    Positions.push(position);
  }
  await Position.insertMany(Positions);
  console.log('------------     Positions Inserted     ------------');

  /*Create Areas */
  console.log('------------       Inserting Areas      ------------');
  await Area.deleteMany({});
  await Area.insertMany(getAreas(NUMBER_AREAS));
  console.log('------------       Areas Inserted       ------------');
};
