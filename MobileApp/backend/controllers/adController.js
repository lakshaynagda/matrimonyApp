const Ad = require('../models/Ad');

// GET ads by type
exports.getAdsByType = async (req, res) => {
  try {
    const { type } = req.params; // 🔥 FIXED from req.query to req.params
    const ads = await Ad.find({ type });
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// CREATE ad
exports.createAd = async (req, res) => {
  try {
    const newAd = new Ad(req.body);
    await newAd.save();
    res.status(201).json(newAd);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create ad' });
  }
};

// DELETE ad
exports.deleteAd = async (req, res) => {
  try {
    await Ad.findByIdAndDelete(req.params.id);
    res.json({ message: 'Ad deleted' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete ad' });
  }
};
