const express = require('express');
const router = express.Router();

// Search coaches by location
router.get('/search', async (req, res) => {
  const location = req.query.location;
  
  if (!location) {
    return res.status(400).json({ message: 'Location parameter is required.' });
  }
  
  try {
    // For now, return mock data since we don't have a full coach database
    // In a full implementation, this would query the coaches table
    const mockCoaches = [
      {
        id: 1,
        name: `Coach in ${location}`,
        specialty: 'Beginner to Advanced',
        level: 'Professional',
        experience_years: 8,
        hourly_rate: 65.00,
        availability: 'Weekdays 9am-6pm',
        certification: 'IPTPA Certified'
      },
      {
        id: 2,
        name: `Coach Sarah in ${location}`,
        specialty: 'Competitive Play',
        level: 'Certified',
        experience_years: 5,
        hourly_rate: 75.00,
        availability: 'Weekends 8am-4pm',
        certification: 'Pickleball Pro Certified'
      }
    ];
    
    res.json(mockCoaches);
  } catch (error) {
    console.error('Error searching coaches:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;