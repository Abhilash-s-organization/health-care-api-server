module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Doctor", {
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      specialization: DataTypes.STRING,
      phone: DataTypes.STRING,
      email: DataTypes.STRING,
      experienceYears: DataTypes.INTEGER,
      salary: DataTypes.FLOAT,
    });
  };
  