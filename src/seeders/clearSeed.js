const sequelize = require('../config/db');
const Monitor = require('../models/monitor');
const Content = require('../models/content');

// associations
Monitor.hasMany(Content, { foreignKey: 'monitorId', onDelete: 'SET NULL' });
Content.belongsTo(Monitor, { foreignKey: 'monitorId' });

async function clearSeedData() {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');

    // Delete all content first (due to foreign key)
    const contentCount = await Content.destroy({ where: {} });
    console.log(`Deleted ${contentCount} content items.`);

    // Delete all monitors
    const monitorCount = await Monitor.destroy({ where: {} });
    console.log(`Deleted ${monitorCount} monitors.`);

    console.log('All seed data cleared!');
    process.exit(0);
  } catch (err) {
    console.error('Clear failed:', err);
    process.exit(1);
  }
}

clearSeedData();
