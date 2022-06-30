var { faker } = require('@faker-js/faker');

const getAreas = (number) => {
  const Areas = [];

  for (var x = 0; x < number; x++) {
    const Coordinates = [];
    const coordinateStartEnd = faker.address
      .nearbyGPSCoordinate([40, -8])
      .map((str) => {
        return Number(str);
      });
    Coordinates.push(coordinateStartEnd);
    for (var l = 0; l <= Math.floor(Math.random() * 3) + 3; l++) {
      Coordinates.push(
        faker.address.nearbyGPSCoordinate([40, -8]).map((str) => {
          return Number(str);
        }),
      );
    }
    Coordinates.push(coordinateStartEnd);

    let n = (Math.random() * 0xfffff * 1000000).toString(16);
    const randomColor = '#' + n.slice(0, 6);

    const area = {
      name: faker.random.word(),
      price: faker.random.numeric(2),
      color: randomColor,
      polygon: {
        type: 'Polygon',
        coordinates: Coordinates,
      },
    };
    Areas.push(area);
  }
  return Areas;
};

module.exports = getAreas;
