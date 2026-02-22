/*
  # Create Yawsonhub Movie Database Schema

  1. New Tables
    - `genres`
      - `id` (uuid, primary key)
      - `name` (text, unique) - Genre name (Action, Comedy, Drama, etc.)
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `movies`
      - `id` (uuid, primary key)
      - `title` (text) - Movie title
      - `description` (text) - Movie plot/synopsis
      - `release_year` (integer) - Year of release
      - `poster_url` (text) - URL to movie poster image
      - `backdrop_url` (text) - URL to backdrop/banner image
      - `rating` (numeric) - Movie rating (0-10)
      - `duration` (integer) - Duration in minutes
      - `director` (text) - Director name
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `movie_genres`
      - `id` (uuid, primary key)
      - `movie_id` (uuid, foreign key) - Reference to movies
      - `genre_id` (uuid, foreign key) - Reference to genres
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (movies are publicly viewable)
    - Restrict write operations to authenticated users only

  3. Notes
    - Using UUIDs for all primary keys
    - Timestamps default to current time
    - Rating stored as numeric for precision
    - Junction table enables many-to-many relationship between movies and genres
*/

-- Create genres table
CREATE TABLE IF NOT EXISTS genres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create movies table
CREATE TABLE IF NOT EXISTS movies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  release_year integer,
  poster_url text DEFAULT '',
  backdrop_url text DEFAULT '',
  rating numeric(3,1) DEFAULT 0,
  duration integer DEFAULT 0,
  director text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create movie_genres junction table
CREATE TABLE IF NOT EXISTS movie_genres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  movie_id uuid REFERENCES movies(id) ON DELETE CASCADE,
  genre_id uuid REFERENCES genres(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(movie_id, genre_id)
);

-- Enable RLS
ALTER TABLE genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE movie_genres ENABLE ROW LEVEL SECURITY;

-- Policies for genres (public read, authenticated write)
CREATE POLICY "Anyone can view genres"
  ON genres FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert genres"
  ON genres FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update genres"
  ON genres FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete genres"
  ON genres FOR DELETE
  TO authenticated
  USING (true);

-- Policies for movies (public read, authenticated write)
CREATE POLICY "Anyone can view movies"
  ON movies FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert movies"
  ON movies FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update movies"
  ON movies FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete movies"
  ON movies FOR DELETE
  TO authenticated
  USING (true);

-- Policies for movie_genres (public read, authenticated write)
CREATE POLICY "Anyone can view movie genres"
  ON movie_genres FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert movie genres"
  ON movie_genres FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update movie genres"
  ON movie_genres FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete movie genres"
  ON movie_genres FOR DELETE
  TO authenticated
  USING (true);