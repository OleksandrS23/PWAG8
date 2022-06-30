var { faker } = require('@faker-js/faker');

const userByDefault = {
  email: 'a16991@alunos.ipca.pt',
  date: faker.date.birthdate(),
  name: 'Oleksandr Sierov',
  password: 'change-me-please',
  userType: 'Admin',
};

const getUsers = (num) => {
  const userData = [];
  for (y = 0; y < num; y++) {
    const user = {
      email: faker.internet.email(),
      date: faker.date.birthdate(),
      name: faker.name.findName(),
      password: faker.internet.password(),
      userType: 'User',
    };
    userData.push(user);
  }
  userData.push(userByDefault);
  return userData;
};
module.exports = getUsers;
