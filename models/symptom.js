module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Symptom", {
      name: DataTypes.STRING,
      description: DataTypes.TEXT,
      duration: DataTypes.STRING, // e.g., 3 days
      severity: DataTypes.STRING, // mild, moderate, severe
    });
  };
  