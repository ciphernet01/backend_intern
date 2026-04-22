const { Sequelize } = require('sequelize');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // This will create the SQLite DB file in the backend root
  logging: false
});

module.exports = db;
