module.exports = (sequelize, DataTypes) => {
  const Session = sequelize.define("Session", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    conference_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    topic: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    speaker: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    schedule: {
      type: DataTypes.DATE, 
      allowNull: false,
    },
  });

  Session.associate = (models) => {
    Session.belongsTo(models.Conference, {
      foreignKey: "conference_id",
      as: "conference",
    });
    Session.hasMany(models.Records, {
      foreignKey: "session_id",
      as: "records",
    });
  };

  return Session;
};
