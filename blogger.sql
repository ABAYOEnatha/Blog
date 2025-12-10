-- DSE Blog API schema
DROP DATABASE IF EXISTS dse_blog;
CREATE DATABASE dse_blog;
USE dse_blog;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','author','reader') NOT NULL DEFAULT 'reader',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tags (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  status ENUM('draft','published') NOT NULL DEFAULT 'draft',
  category_id INT,
  tag_id INT,
  author_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE SET NULL,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert a default admin (password: admin123)
-- Replace salt/hash in production; this is for demo/testing only
INSERT INTO users (name, email, password, role) VALUES ('Admin','admin@example.com','$2b$10$7Y1ZkKq3bQdQ8Q0JY6O3zO8aB1wZqj2Y3rV5Q0v9oZy1a6mB9cP2', 'admin');
