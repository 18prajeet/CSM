require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const sequelize = require('./config/db');

// Load models
const Monitor = require('./models/monitor');
const Content = require('./models/content');

// Define associations AFTER models are loaded
Monitor.hasMany(Content, {
  foreignKey: 'monitorId',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE'
});

Content.belongsTo(Monitor, {
  foreignKey: 'monitorId',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE'
});

// Load routes
const monitorRoutes = require('./routes/monitorRoutes');
const contentRoutes = require('./routes/contentRoutes');
const playlistRoutes = require('./routes/playlistRoutes');


const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});


// Test route
app.get('/', (req, res) => res.json({ status: 'ok' }));

// API routes
app.use('/api/monitors', monitorRoutes);
app.use('/api/contents', contentRoutes);
app.use("/api/playlists", playlistRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();

    console.log("Syncing database...");
    // BEST for dev: recreates broken columns and foreign keys automatically
    await sequelize.sync({ alter: true });

    app.listen(PORT, () =>
      console.log(`Server listening on port ${PORT}`)
    );
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
