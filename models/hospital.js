module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Hospital", {
      name: DataTypes.STRING,
      address: DataTypes.STRING,
      phone: DataTypes.STRING,
      email: DataTypes.STRING,
      capacity: DataTypes.INTEGER, // number of beds
      establishedYear: DataTypes.INTEGER,
    });
  };
  