module.exports = (sequelize, DataTypes) => {
    return sequelize.define("MedicalHistory", {
      recordDate: DataTypes.DATE,
      notes: DataTypes.TEXT,
      treatment: DataTypes.STRING,
    });
  };
  