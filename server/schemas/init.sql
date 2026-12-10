-- ============================================
-- Vivaha Wedding Platform — Database Schema
-- PostgreSQL
-- ============================================

-- Users table (existing — preserved)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(300) UNIQUE NOT NULL,
  type VARCHAR(20) DEFAULT 'registered',
  created_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP DEFAULT NOW(),
  login_count INTEGER DEFAULT 1
);

-- Orders table (existing — preserved)
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(50) UNIQUE NOT NULL,
  user_email VARCHAR(300) NOT NULL,
  user_name VARCHAR(200),
  items JSONB NOT NULL DEFAULT '[]',
  total NUMERIC(12, 2) DEFAULT 0,
  shipping JSONB DEFAULT '{}',
  status VARCHAR(30) DEFAULT 'confirmed',
  placed_at TIMESTAMP DEFAULT NOW()
);

-- Products (men + women clothing, accessories, etc.)
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  product_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  brand VARCHAR(200),
  category VARCHAR(100) NOT NULL,
  section VARCHAR(10) NOT NULL CHECK (section IN ('men', 'women')),
  price NUMERIC(10, 2) NOT NULL,
  original_price NUMERIC(10, 2),
  discount INTEGER DEFAULT 0,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  image TEXT,
  color VARCHAR(50),
  sizes JSONB DEFAULT '[]',
  badge VARCHAR(20),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Venues
CREATE TABLE IF NOT EXISTS venues (
  id SERIAL PRIMARY KEY,
  venue_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  location VARCHAR(100) NOT NULL,
  capacity INTEGER DEFAULT 0,
  price_per_day NUMERIC(12, 2) DEFAULT 0,
  price NUMERIC(12, 2) DEFAULT 0,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  image TEXT,
  amenities JSONB DEFAULT '[]',
  packages JSONB DEFAULT '{}',
  description TEXT,
  available_dates JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Jewellery
CREATE TABLE IF NOT EXISTS jewellery (
  id SERIAL PRIMARY KEY,
  jewellery_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(100) NOT NULL,
  type VARCHAR(20) DEFAULT 'gold',
  price NUMERIC(12, 2) NOT NULL,
  original_price NUMERIC(12, 2),
  weight VARCHAR(20),
  karat VARCHAR(20),
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  image TEXT,
  badge VARCHAR(20),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Makeup Artists
CREATE TABLE IF NOT EXISTS makeup_artists (
  id SERIAL PRIMARY KEY,
  artist_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  specialty VARCHAR(50) NOT NULL,
  location VARCHAR(100) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  experience VARCHAR(30),
  image TEXT,
  services JSONB DEFAULT '[]',
  badge VARCHAR(20),
  bio TEXT,
  available_dates JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Caterers
CREATE TABLE IF NOT EXISTS caterers (
  id SERIAL PRIMARY KEY,
  caterer_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  cuisine VARCHAR(100),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Decorators
CREATE TABLE IF NOT EXISTS decorators (
  id SERIAL PRIMARY KEY,
  decorator_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Entertainers
CREATE TABLE IF NOT EXISTS entertainers (
  id SERIAL PRIMARY KEY,
  entertainer_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Photographers
CREATE TABLE IF NOT EXISTS photographers (
  id SERIAL PRIMARY KEY,
  photographer_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Hotels (accommodation)
CREATE TABLE IF NOT EXISTS hotels (
  id SERIAL PRIMARY KEY,
  hotel_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Vehicles
CREATE TABLE IF NOT EXISTS vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Gifts
CREATE TABLE IF NOT EXISTS gifts (
  id SERIAL PRIMARY KEY,
  gift_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) DEFAULT 'All Cities',
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Rentals
CREATE TABLE IF NOT EXISTS rentals (
  id SERIAL PRIMARY KEY,
  rental_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Pre-marriage packages
CREATE TABLE IF NOT EXISTS premarriage_packages (
  id SERIAL PRIMARY KEY,
  package_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(2, 1) DEFAULT 4.0,
  reviews INTEGER DEFAULT 0,
  location VARCHAR(100) NOT NULL,
  image TEXT,
  features JSONB DEFAULT '[]',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- Indexes for common query patterns
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_section ON products(section);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_section_category ON products(section, category);
CREATE INDEX IF NOT EXISTS idx_venues_location ON venues(location);
CREATE INDEX IF NOT EXISTS idx_jewellery_category ON jewellery(category);
CREATE INDEX IF NOT EXISTS idx_jewellery_type ON jewellery(type);
CREATE INDEX IF NOT EXISTS idx_makeup_artists_specialty ON makeup_artists(specialty);
CREATE INDEX IF NOT EXISTS idx_makeup_artists_location ON makeup_artists(location);
CREATE INDEX IF NOT EXISTS idx_caterers_category ON caterers(category);
CREATE INDEX IF NOT EXISTS idx_decorators_category ON decorators(category);
CREATE INDEX IF NOT EXISTS idx_entertainers_category ON entertainers(category);
CREATE INDEX IF NOT EXISTS idx_photographers_category ON photographers(category);
CREATE INDEX IF NOT EXISTS idx_hotels_category ON hotels(category);
CREATE INDEX IF NOT EXISTS idx_vehicles_category ON vehicles(category);
CREATE INDEX IF NOT EXISTS idx_gifts_category ON gifts(category);
CREATE INDEX IF NOT EXISTS idx_rentals_category ON rentals(category);
CREATE INDEX IF NOT EXISTS idx_premarriage_category ON premarriage_packages(category);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(user_email);

-- One-time sign-up codes. Kept in the database (not in memory) so they survive
-- between requests when the API runs as serverless functions.
CREATE TABLE IF NOT EXISTS otps (
  email VARCHAR(300) PRIMARY KEY,
  otp VARCHAR(10) NOT NULL,
  name VARCHAR(200),
  expires_at TIMESTAMP NOT NULL
);
