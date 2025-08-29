const express = require('express');
const router = express.Router();
const adController = require('../controllers/adController');

router.get('/type/:type', adController.getAdsByType);
    // GET /api/ads?type=slider
router.post('/', adController.createAd);          // POST /api/ads
router.delete('/:id', adController.deleteAd);     // DELETE /api/ads/:id

module.exports = router;
