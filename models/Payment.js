'use strict';

module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    registration_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    amount: DataTypes.FLOAT,
    method: DataTypes.STRING,
    paid_at: DataTypes.DATE,
  });

  Payment.associate = (models) => {
    Payment.belongsTo(models.Registration, {
      foreignKey: 'registration_id',
      as: 'registration',
    });
  };

  return Payment;
};
