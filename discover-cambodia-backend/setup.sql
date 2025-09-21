-- Create database for Discover Cambodia project
CREATE DATABASE IF NOT EXISTS discover_cambodia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE discover_cambodia;

-- Create attractions table
CREATE TABLE IF NOT EXISTS attractions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500),
    rating DECIMAL(3,2) DEFAULT 0.00,
    category ENUM('temple', 'nature', 'culture', 'food') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO attractions (name, location, description, image_url, rating, category) VALUES
('Angkor Wat', 'Siem Reap', 'The magnificent temple complex and UNESCO World Heritage site', 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400', 5.00, 'temple'),
('Phnom Penh Royal Palace', 'Phnom Penh', 'The royal residence and Silver Pagoda complex', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', 4.50, 'culture'),
('Koh Rong Island', 'Sihanoukville', 'Pristine beaches and crystal clear waters', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', 4.80, 'nature'),
('Cambodian Street Food', 'Various Cities', 'Authentic Khmer cuisine and local delicacies', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400', 4.70, 'food'),
('Bayon Temple', 'Siem Reap', 'Famous for its massive stone faces carved into the temple towers', 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400', 4.90, 'temple'),
('Tonle Sap Lake', 'Siem Reap', 'The largest freshwater lake in Southeast Asia', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', 4.30, 'nature'),
('Killing Fields', 'Phnom Penh', 'Historical site commemorating the victims of the Khmer Rouge', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', 4.20, 'culture'),
('Kep Crab Market', 'Kep', 'Famous for its fresh seafood and crab dishes', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400', 4.60, 'food');

-- Show the created data
SELECT * FROM attractions;
