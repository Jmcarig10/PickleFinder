const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Get user profile (protected)
router.get('/profile', authMiddleware.authenticate, authController.getProfile);

// Update user profile (protected)
router.put('/profile', authMiddleware.authenticate, async (req, res) => {
  try {
    const { firstname, lastname, address } = req.body;
    const userId = req.user.id;

    const [result] = await authController.execute(
      'UPDATE users SET firstname = ?, lastname = ?, address = ?, updatedat = NOW() WHERE id = ?',
      [firstname, lastname, address, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({ message: 'Profile updated successfully.' });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;