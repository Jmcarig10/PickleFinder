const express = require('express');
const router = express.Router();

// Search courts by location
router.get('/search', async (req, res) => {
  const location = req.query.location;
  
  if (!location) {
    return res.status(400).json({ message: 'Location parameter is required.' });
  }
  
  try {
    // For now, return mock data since we don't have a full court database
    // In a full implementation, this would query the courts table
    const mockCourts = [
      {
        id: 1,
        name: `${location} Community Court`,
        address: '123 Main St',
        city: location,
        state: 'CA',
        surface_type: 'Outdoor Concrete',
        capacity: 4,
        price_per_hour: 15.00,
        amenities: ['Restrooms', 'Parking', 'Lighting']
      },
      {
        id: 2,
        name: `${location} Riverside Club`,
        address: '456 River Rd',
        city: location,
        state: 'FL',
        surface_type: 'Outdoor Asphalt',
        capacity: 8,
        price_per_hour: 25.00,
        amenities: ['Changing Rooms', 'Pro Shop', 'Café']
      }
    ];
    
    res.json(mockCourts);
  } catch (error) {
    console.error('Error searching courts:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;