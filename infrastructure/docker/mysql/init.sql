-- MySQL Initialization Script for i-Sante Platform
-- This script runs on first container startup

-- Create databases
CREATE DATABASE IF NOT EXISTS isante_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS photos_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create users
CREATE USER IF NOT EXISTS 'isante_user'@'%' IDENTIFIED BY 'isante_password';
CREATE USER IF NOT EXISTS 'photos_user'@'%' IDENTIFIED BY 'photos_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON isante_db.* TO 'isante_user'@'%';
GRANT ALL PRIVILEGES ON photos_db.* TO 'photos_user'@'%';

FLUSH PRIVILEGES;

-- iSante Database Tables (will be managed by Hibernate/JPA)
USE isante_db;

-- Photos Database Tables (will be managed by Hibernate/JPA)
USE photos_db;

-- Create uploads table for photo service metadata
CREATE TABLE IF NOT EXISTS photo_metadata (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    original_filename VARCHAR(255) NOT NULL,
    stored_filename VARCHAR(255) NOT NULL,
    content_type VARCHAR(100) NOT NULL,
    file_size BIGINT NOT NULL,
    upload_path VARCHAR(500) NOT NULL,
    entity_type VARCHAR(50),
    entity_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_entity (entity_type, entity_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO photo_metadata (original_filename, stored_filename, content_type, file_size, upload_path, entity_type, entity_id)
VALUES 
    ('sample-profile.jpg', 'profile_12345.jpg', 'image/jpeg', 102400, '/uploads/profiles/', 'USER', 1),
    ('clinic-photo.png', 'clinic_67890.png', 'image/png', 204800, '/uploads/clinics/', 'CLINIC', 1)
ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;