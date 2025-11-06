'use strict';

module.exports = (sequelize, DataTypes) => {
  const Records = sequelize.define('Records', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    registration_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    notes: DataTypes.TEXT,
    created_at: DataTypes.DATE,
  });

  Records.associate = (models) => {
    Records.belongsTo(models.Registration, {
      foreignKey: 'registration_id',
      as: 'registration',
    });
  };

  return Records;
};
