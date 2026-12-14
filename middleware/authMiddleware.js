const jwt = require('jsonwebtoken');

// Protect routes - verify JWT token and attach user to request
exports.authenticate = (req, res, next) => {
  let token = null;

  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1]; // "Bearer <token>"

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'picklefinder-secret-key');

      // Attach user info to request (excluding password)
      req.user = {
        id: decoded.id,
        username: decoded.username
      };

      next();
    } catch (error) {
      // Token verification failed (expired, invalid, etc.)
      return res.status(401).json({ message: 'Invalid or expired token. Please log in again.' });
    }
  } else {
    // No token provided
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }
};

// Optional: Check if user is authenticated (for session-based auth)
exports.checkAuth = (req, res, next) => {
  if (req.user) {
    next();
  } else {
    return res.status(401).json({ message: 'Access denied. No authenticated user.' });
  }
};