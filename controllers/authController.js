const { execute } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user
exports.register = async (req, res) => {
  try {
    const { username, password, firstname, lastname, address } = req.body;

    // Validate required fields
    if (!username || !password || !firstname || !lastname) {
      return res.status(400).json({ message: 'All required fields must be provided.' });
    }

    // Check if username already exists
    const [existingUsers] = await execute('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: 'Username already exists. Please choose a different one.' });
    }

    // Hash password using bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert new user into the database
    const [result] = await execute(
      'INSERT INTO users (username, password, firstname, lastname, address, createdat, updatedat) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      [username, hashedPassword, firstname, lastname, address || null]
    );

    res.status(201).json({
      message: 'User registered successfully!',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error during registration.' });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    // Find user by username
    const [users] = await execute('SELECT id, username, password FROM users WHERE username = ?', [username]);
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials. Username or password incorrect.' });
    }

    const user = users[0];

    // Verify password using bcrypt
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials. Username or password incorrect.' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET || 'picklefinder-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        username: user.username,
        firstname: user.firstname
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error during login.' });
  }
};

// Logout user (invalidate session/token)
exports.logout = (req, res) => {
  // With JWT, client should discard the token
  // With sessions, we can destroy the session
  if (req.session) {
    req.session.destroy(err => {
      if (err) return res.status(500).json({ message: 'Error during logout.' });
      res.json({ message: 'Logged out successfully.' });
    });
  } else {
    res.json({ message: 'Logged out successfully.' });
  }
};

// Get user profile (protected route)
exports.getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized. No user found.' });
    }
    const [users] = await execute('SELECT id, username, firstname, lastname, address, createdat, updatedat FROM users WHERE id = ?', [req.user.id]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json(users[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};