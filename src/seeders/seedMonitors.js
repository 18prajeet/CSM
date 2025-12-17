const sequelize = require('../config/db');
const Monitor = require('../models/monitor');
const Content = require('../models/content');

// associations
Monitor.hasMany(Content, { foreignKey: 'monitorId', onDelete: 'SET NULL' });
Content.belongsTo(Monitor, { foreignKey: 'monitorId' });

const locations = ['Main Lobby', 'Floor 1', 'Floor 2', 'Floor 3', 'Cafeteria', 'Reception', 'Meeting Room A', 'Meeting Room B', 'Parking', 'Conference Hall'];
const contentTypes = ['image', 'video', 'html', 'ticker'];
const contentTitles = ['Welcome', 'Promo', 'News', 'Alert', 'Menu', 'Schedule', 'Announcement', 'Ad', 'Reminder'];

async function seedMonitors() {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');

    // Sync tables
    await sequelize.sync({ alter: true });
    console.log('Tables synced.');

    // Clear existing data (optional - comment out to keep)
    // await Monitor.destroy({ where: {} });
    // await Content.destroy({ where: {} });

    // Create 100 monitors
    const monitors = [];
    for (let i = 1; i <= 100; i++) {
      monitors.push({
        name: `Monitor-${String(i).padStart(4, '0')}`,
        ipAddress: `192.168.1.${(i % 255) || 255}`,
        location: locations[i % locations.length],
        status: i % 3 === 0 ? 'offline' : i % 2 === 0 ? 'online' : 'unknown',
        lastSeen: new Date(Date.now() - Math.random() * 86400000), // random time in last 24h
      });
    }

    const createdMonitors = await Monitor.bulkCreate(monitors);
    console.log(`Created ${createdMonitors.length} monitors.`);

    // Create 300 content items (3 per monitor on average)
    const contents = [];
    for (let i = 0; i < 300; i++) {
      const randomMonitor = createdMonitors[Math.floor(Math.random() * createdMonitors.length)];
      contents.push({
        title: `${contentTitles[i % contentTitles.length]}-${i}`,
        type: contentTypes[i % contentTypes.length],
        url: `https://example.com/content/${i}.jpg`,
        active: i % 4 !== 0, // 75% active
        monitorId: randomMonitor.id,
      });
    }

    const createdContents = await Content.bulkCreate(contents);
    console.log(`Created ${createdContents.length} content items.`);

    console.log('Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seedMonitors();
