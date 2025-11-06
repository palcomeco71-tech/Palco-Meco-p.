'use strict';

module.exports = (sequelize, DataTypes) => {
  const Conference = sequelize.define('Conference', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: DataTypes.STRING,
    location: DataTypes.STRING,
    date: DataTypes.DATE,
  });

  Conference.associate = (models) => {
    Conference.hasMany(models.Registration, {
      foreignKey: 'conference_id',
      as: 'registrations',
    });
  };

  return Conference;
};
