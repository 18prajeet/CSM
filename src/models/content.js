const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Content = sequelize.define('Content', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  url: {
    type: DataTypes.STRING,
  },
  schedule: {
    type: DataTypes.JSON,
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  monitorId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
    field: 'monitor_id'
    // references can be added if Monitor model exists
  },
  current: {                  
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  }
}, {
  tableName: 'contents',
  timestamps: true,
});

module.exports = Content;
