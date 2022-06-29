var { faker } = require('@faker-js/faker');

const userData = [];
userByDefault = {
  email: 'a16991@alunos.ipca.pt',
  date: faker.date.birthdate(),
  name: 'Oleksandr Sierov',
  password: 'change-me-please',
  userType: 'Admin',
};
userData.push(userByDefault);

for (y = 0; y < 1; y++) {
  const user = {
    email: faker.internet.email(),
    date: faker.date.birthdate(),
    name: faker.name.findName(),
    password: faker.internet.password(),
    userType: 'User',
  };
  userData.push(user);
}

module.exports = userData;
