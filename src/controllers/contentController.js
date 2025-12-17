const Content = require('../models/content');
const Monitor = require('../models/monitor');

exports.createContent = async (req, res) => {
  try {
    const { title, type, url, schedule, monitorId } = req.body;
    const content = await Content.create({ title, type, url, schedule, monitorId });
    return res.status(201).json(content);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllContent = async (req, res) => {
  try {
    const contents = await Content.findAll({ include: [{ model: Monitor }] });
    return res.json(contents);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id, { include: [{ model: Monitor }] });
    if (!content) return res.status(404).json({ error: 'Content not found' });
    return res.json(content);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.updateContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id);
    if (!content) return res.status(404).json({ error: 'Content not found' });
    await content.update(req.body);
    return res.json(content);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id);
    if (!content) return res.status(404).json({ error: 'Content not found' });
    await content.destroy();
    return res.json({ message: 'Content deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }

};// Set the clicked content as current
exports.setCurrentContent = async (req, res) => {
  try {
    const contentId = parseInt(req.params.id, 10);

    // 1. Find the content item
    const content = await Content.findByPk(contentId);
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    // 2. Unset current content for this monitor
    await Content.update(
      { current: false },
      { where: { monitorId: content.monitorId } }
    );

    // 3. Set this content as current
    content.current = true;
    content.active = 1; // ensure it is active
    await content.save();

    console.log('setCurrentContent: ', content.id, 'is now current');

    res.json({ message: 'Content set as current', content });
  } catch (err) {
    console.error('setCurrentContent error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get the current content for a monitor
exports.getCurrentContent = async (req, res) => {
  try {
    const monitorId = parseInt(req.params.monitorId, 10);
    console.log("getCurrentContent called with monitorId:", monitorId);

    const content = await Content.findOne({
      where: { monitorId, current: true, active: 1 },
    });

    if (!content) {
      console.log("No current content for monitor", monitorId);
      return res.json(null);
    }

    console.log("getCurrentContent result:", content.id);
    return res.json(content);
  } catch (err) {
    console.error("getCurrentContent error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};
const db = require("../config/db");

// --------------------------------------------------------
// ADD CONTENT TO PLAYLIST
// --------------------------------------------------------
exports.addToPlaylist = (req, res) => {
    const { monitor_id, content_id, position } = req.body;

    if (!monitor_id || !content_id || !position) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const sql = `
        INSERT INTO playlists (monitor_id, content_id, position)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [monitor_id, content_id, position], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({
            message: "Added to playlist",
            id: result.insertId
        });
    });
};

// --------------------------------------------------------
// GET PLAYLIST FOR A MONITOR
// --------------------------------------------------------
exports.getPlaylist = (req, res) => {
    const { monitorId } = req.params;

    const sql = `
        SELECT 
            p.id AS playlist_item_id,
            p.position,
            c.id AS content_id,
            c.title,
            c.url,
            c.type
        FROM playlists p
        JOIN contents c ON p.content_id = c.id
        WHERE p.monitor_id = ?
        ORDER BY p.position ASC
    `;

    db.query(sql, [monitorId], (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
};

// --------------------------------------------------------
// DELETE PLAYLIST ITEM
// --------------------------------------------------------
exports.deletePlaylistItem = (req, res) => {
    const { playlistItemId } = req.params;

    const sql = `DELETE FROM playlists WHERE id = ?`;

    db.query(sql, [playlistItemId], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Playlist item removed" });
    });
};
