module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Disease", {
      name: DataTypes.STRING,
      description: DataTypes.TEXT,
      severity: DataTypes.STRING, // mild, moderate, severe
    });
  };
  