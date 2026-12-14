const mysql = require('mysql2');

// Create a MySQL connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'picklefinder',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Promisify pool methods for easier async/await usage
const execute = (sql, params) => {
  return new Promise((resolve, reject) => {
    db.execute(sql, params, (err, results, fields) => {
      if (err) return reject(err);
      resolve({ results, fields });
    });
  });
};

module.exports = {
  db,
  execute
};