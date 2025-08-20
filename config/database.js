const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("hospital_db", "postgres", "victory", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

module.exports = sequelize;
