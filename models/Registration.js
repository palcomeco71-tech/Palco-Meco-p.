'use strict';

module.exports = (sequelize, DataTypes) => {
  const Registration = sequelize.define('Registration', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    attendee_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    conference_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    registration_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  Registration.associate = (models) => {
    Registration.belongsTo(models.Attendee, {
      foreignKey: 'attendee_id',
      as: 'attendee',
    });
    Registration.belongsTo(models.Conference, {
      foreignKey: 'conference_id',
      as: 'conference',
    });
    Registration.hasMany(models.Payment, {
      foreignKey: 'registration_id',
      as: 'payments',
    });
    Registration.hasMany(models.Records, {
      foreignKey: 'registration_id',
      as: 'records',
    });
  };

  return Registration;
};
