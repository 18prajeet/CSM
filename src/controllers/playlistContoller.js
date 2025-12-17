const Playlist = require('../models/playlist'); // Use direct import
const Content = require('../models/content');

// ---------------- ADD TO PLAYLIST ----------------
exports.addToPlaylist = async (req, res) => {
  try {
    const { monitorId, contentId, position } = req.body; // camelCase

    if (!monitorId || !contentId || position === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const playlistItem = await Playlist.create({
      monitorId,
      contentId,
      position
    });

    res.json({
      message: "Added to playlist",
      id: playlistItem.id
    });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ---------------- GET PLAYLIST ----------------
exports.getPlaylist = async (req, res) => {
  try {
    const monitorId = req.params.monitorId;

    if (!monitorId) {
      return res.status(400).json({ message: "monitorId is required" });
    }

    const playlistItems = await Playlist.findAll({
      where: { monitorId },
      include: [
        {
          model: Content,
          as: 'content',          // ✅ must match alias in model
          attributes: ['id', 'title', 'url', 'type']
        }
      ],
      order: [['position', 'ASC']]
    });

    const result = playlistItems.map(item => ({
      playlistItemId: item.id,
      position: item.position,
      monitorId: item.monitorId,
      contentId: item.content.id,   // ✅ note lowercase 'content'
      title: item.content.title,
      url: item.content.url,
      type: item.content.type
    }));

    res.json(result);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ---------------- DELETE PLAYLIST ITEM ----------------
exports.deletePlaylistItem = async (req, res) => {
  try {
    const { playlistItemId } = req.params;

    if (!playlistItemId) {
      return res.status(400).json({ error: "playlistItemId is required" });
    }

    const deleted = await Playlist.destroy({ where: { id: playlistItemId } });

    if (!deleted) {
      return res.status(404).json({ error: "Playlist item not found" });
    }

    res.json({ message: "Playlist item removed" });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: err.message });
  }
};
// ---------------- UPDATE PLAYLIST ORDER ----------------
exports.updatePlaylistOrder = async (req, res) => {
  try {
    const { order } = req.body; // array of { playlistItemId, position }

    if (!Array.isArray(order)) {
      return res.status(400).json({ error: "Order must be an array" });
    }

    const updates = order.map(item =>
      Playlist.update(
        { position: item.position },
        { where: { id: item.playlistItemId } }
      )
    );

    await Promise.all(updates);

    res.json({ message: "Playlist order updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
