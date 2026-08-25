-- ============================================================
-- UI COMPONENT REPOSITORY - DATABASE SETUP
-- Run this in phpMyAdmin SQL tab to setup everything
-- ============================================================

-- Create database
CREATE DATABASE IF NOT EXISTS ui_repository;
USE ui_repository;

-- Drop existing table if it exists (to start fresh)
DROP TABLE IF EXISTS components;

-- Create components table
CREATE TABLE components (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    link VARCHAR(500) NOT NULL,
    image VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert all 25 components
INSERT INTO components (name, category, link) VALUES
('Rotating Text Button', 'Buttons', 'components/button-1.html'),
('Glowing Button', 'Buttons', 'components/button-2.html'),
('Animated Hover Button', 'Buttons', 'components/button-3.html'),
('Gradient Button', 'Buttons', 'components/button-4.html'),
('Interactive Button', 'Buttons', 'components/button-5.html'),
('Modern Card', 'Cards', 'components/card-1.html'),
('Hoverable Card', 'Cards', 'components/card-2.html'),
('Gradient Card', 'Cards', 'components/card-3.html'),
('Shadow Card', 'Cards', 'components/card-4.html'),
('Minimalist Card', 'Cards', 'components/card-5.html'),
('Animated Input', 'Inputs', 'components/input-1.html'),
('Floating Label Input', 'Inputs', 'components/input-2.html'),
('Icon Input', 'Inputs', 'components/input-3.html'),
('Search Input', 'Inputs', 'components/input-4.html'),
('Password Input', 'Inputs', 'components/input-5.html'),
('Spinner Loader', 'Loaders', 'components/loader-1.html'),
('Animated Dots Loader', 'Loaders', 'components/loader-2.html'),
('Bar Loader', 'Loaders', 'components/loader-3.html'),
('Pulse Loader', 'Loaders', 'components/loader-4.html'),
('Wave Loader', 'Loaders', 'components/loader-5.html'),
('Animated Checkbox', 'Checkboxes', 'components/checkbox-1.html'),
('Toggle Checkbox', 'Checkboxes', 'components/checkbox-2.html'),
('Custom Checkbox', 'Checkboxes', 'components/checkbox-3.html'),
('Glowing Checkbox', 'Checkboxes', 'components/checkbox-4.html'),
('Smooth Checkbox', 'Checkboxes', 'components/checkbox-5.html');

-- ============================================================
-- SUCCESS! Database and table created with 25 components
-- ============================================================
