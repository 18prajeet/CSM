const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Monitor = sequelize.define('Monitor', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ipAddress: {
    type: DataTypes.STRING,
  },
  location: {
    type: DataTypes.STRING,
  },
  status: {
    type: DataTypes.ENUM('online', 'offline', 'unknown'),
    defaultValue: 'unknown',
  },
  lastSeen: {
    type: DataTypes.DATE,
  }
}, {
  tableName: 'monitors'
});

module.exports = Monitor;
