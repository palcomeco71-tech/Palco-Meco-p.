'use strict';

module.exports = (sequelize, DataTypes) => {
  const Attendee = sequelize.define('Attendee', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
    email: DataTypes.STRING,
  });

  Attendee.associate = (models) => {
    Attendee.hasMany(models.Registration, {
      foreignKey: 'attendee_id',
      as: 'registrations',
    });
  };

  return Attendee;
};
