module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Appointment", {
      date: DataTypes.DATE,
      status: DataTypes.STRING,
      notes: DataTypes.TEXT,
      reason: DataTypes.STRING, // why patient came
    });
  };
  