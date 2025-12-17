const Monitor = require('../models/monitor');
const Content = require('../models/content');

exports.createMonitor = async (req, res) => {
  try {
    const { name, ipAddress, location } = req.body;
    const monitor = await Monitor.create({ name, ipAddress, location });
    return res.status(201).json(monitor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllMonitors = async (req, res) => {
  try {
    const monitors = await Monitor.findAll({ include: [{ model: Content }] });
    return res.json(monitors);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findByPk(req.params.id, { include: [{ model: Content }] });
    if (!monitor) return res.status(404).json({ error: 'Monitor not found' });
    return res.json(monitor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.updateMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findByPk(req.params.id);
    if (!monitor) return res.status(404).json({ error: 'Monitor not found' });
    await monitor.update(req.body);
    return res.json(monitor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findByPk(req.params.id);
    if (!monitor) return res.status(404).json({ error: 'Monitor not found' });
    await monitor.destroy();
    return res.json({ message: 'Monitor deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};
