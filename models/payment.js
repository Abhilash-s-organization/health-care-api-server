module.exports = (sequelize, DataTypes) => {
    return sequelize.define("Payment", {
      amount: DataTypes.FLOAT,
      method: DataTypes.STRING, // cash, card, insurance
      status: DataTypes.STRING, // paid, pending, failed
      paymentDate: DataTypes.DATE,
    });
  };
  