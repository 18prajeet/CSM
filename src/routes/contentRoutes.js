const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

router.post('/', contentController.createContent);
router.get('/', contentController.getAllContent);

router.get('/monitor/:monitorId/current', contentController.getCurrentContent);

router.get('/:id', contentController.getContent);
router.put('/:id', contentController.updateContent);
router.post('/:id/set-current', contentController.setCurrentContent);
router.delete('/:id', contentController.deleteContent);
router.post("/add", contentController.addToPlaylist);
router.get("/:monitorId", contentController.getPlaylist);
router.delete("/:playlistItemId", contentController.deletePlaylistItem);


module.exports = router;
