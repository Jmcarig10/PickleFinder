-- MySQL Database Setup Script for Pickle Finder
-- Run this script in your MySQL client (MySQL Workbench, phpMySQL, CLI, etc.)

-- Create the database
CREATE DATABASE IF NOT EXISTS picklefinder DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci;

USE picklefinder;

-- Create the users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  firstname VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  address TEXT,
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create sample courts table (for future use)
CREATE TABLE IF NOT EXISTS courts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  address TEXT NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50) NOT NULL,
  postal_code VARCHAR(20),
  latitude DECIMAL(10, 6),
  longitude DECIMAL(10, 6),
  capacity INT,
  surface_type VARCHAR(50),
  price_per_hour DECIMAL(10, 2),
  amenities TEXT,
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create sample coaches table (for future use)
CREATE TABLE IF NOT EXISTS coaches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  level VARCHAR(50),
  experience_years INT,
  bio TEXT,
  hourly_rate DECIMAL(10, 2),
  availability TEXT,
  certification TEXT,
  contact_email VARCHAR(150),
  photo_url VARCHAR(255),
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert a default admin user (password: admin123 - hashed)
-- NOTE: Replace with proper bcrypt hash in production
INSERT IGNORE INTO users (username, password, firstname, lastname, address)
VALUES ('admin', '$2a$10$uNID6YCm5YJwOAIkm1l3IOlZ.K/S.QyJ6W4E.d.HeaPjJ5Fon1eGC', 'Admin', 'User', '123 Pickleball Street');

-- Insert sample courts (optional)
INSERT IGNORE INTO courts (name, address, city, state, surface_type, capacity, price_per_hour)
VALUES 
  ('Downtown Community Court', '456 Main St', 'Metroville', 'CA', 'Outdoor Concrete', 4, 15.00),
  ('Riverside Pickleball Club', '789 River Rd', 'Lakeside', 'FL', 'Outdoor Asphalt', 8, 25.00),
  ('Metro Indoor Courts', '321 Oak Ave', 'Metroville', 'CA', 'Indoor Wood', 10, 30.00);

-- Insert sample coaches (optional)
INSERT IGNORE INTO coaches (name, specialty, level, experience_years, hourly_rate, availability)
VALUES 
  ('Coach Mike Johnson', 'Beginner to Advanced', 'Professional', 8, 65.00, 'Weekdays 9am-6pm'),
  ('Coach Sarah Chen', 'Competitive Play', 'Certified', 5, 75.00, 'Weekends 8am-4pm'),
  ('Coach David Rodriguez', 'Footwork & Strategy', 'Intermediate', 3, 50.00, 'Flexible hours');