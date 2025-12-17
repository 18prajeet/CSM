const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Content = require('./content'); // import Content model

const Playlist = sequelize.define('Playlist', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  position: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false
  },
  monitorId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'monitor_id'
  },
  contentId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    field: 'content_id'
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at',
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'playlists',
  timestamps: false
});

// Define association: Playlist belongs to Content
Playlist.belongsTo(Content, {
  foreignKey: 'content_id',
  as: 'content',
  onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

// Optional: if you want reverse association from Content
// Content.hasMany(Playlist, { foreignKey: 'content_id', as: 'playlistEntries' });

module.exports = Playlist;
