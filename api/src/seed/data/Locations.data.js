var { faker } = require('@faker-js/faker');

const locations = (number) => {
  const Locations = [];
  const coordinates = faker.address.nearbyGPSCoordinate([40, -8]);
  for (x = 0; x < number; x++) {
    const location = {
      type: 'Point',
      coordinates: coordinates.map((str) => {
        return Number(str);
      }),
    };
    Locations.push(location);
  }
  return Locations;
};

module.exports = locations;
