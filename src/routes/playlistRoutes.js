const express = require("express");
const router = express.Router();
const playlistController = require('../controllers/playlistContoller');

// Add content to playlist
router.post("/add", playlistController.addToPlaylist);

// Get playlist for a monitor
router.get("/:monitorId", playlistController.getPlaylist);

// Remove item from playlist
router.delete("/item/:playlistItemId", playlistController.deletePlaylistItem);
// Update playlist order
router.put("/order", playlistController.updatePlaylistOrder);

module.exports = router;
