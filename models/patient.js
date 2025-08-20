module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Patient", {
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      dob: DataTypes.DATE,
      gender: DataTypes.STRING,
      phone: DataTypes.STRING,
      email: DataTypes.STRING,
      address: DataTypes.STRING,
      bloodType: DataTypes.STRING,
      emergencyContact: DataTypes.STRING,
    });
  };
  