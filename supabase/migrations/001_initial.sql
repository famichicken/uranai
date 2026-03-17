-- TENARAI Initial Database Migration
-- Palm reading and numerology tables with RLS policies

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- tenarai_readings table
-- Stores palm reading analysis results
-- ============================================
CREATE TABLE IF NOT EXISTS tenarai_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hand TEXT NOT NULL CHECK (hand IN ('left', 'right')),
  image_url TEXT,
  overall_fortune TEXT NOT NULL,
  overall_score INTEGER NOT NULL CHECK (overall_score >= 1 AND overall_score <= 100),
  lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  advice TEXT,
  lucky_color TEXT,
  lucky_number INTEGER CHECK (lucky_number >= 1 AND lucky_number <= 99),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- tenarai_numerology table
-- Stores numerology calculation results
-- ============================================
CREATE TABLE IF NOT EXISTS tenarai_numerology (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  birth_date DATE NOT NULL,
  life_path_number INTEGER NOT NULL CHECK (life_path_number >= 1 AND life_path_number <= 33),
  destiny_number INTEGER CHECK (destiny_number >= 1 AND destiny_number <= 33),
  soul_number INTEGER CHECK (soul_number >= 1 AND soul_number <= 33),
  personality_number INTEGER CHECK (personality_number >= 1 AND personality_number <= 33),
  description TEXT,
  compatibility JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- Row Level Security (RLS) Policies
-- ============================================

-- Enable RLS on both tables
ALTER TABLE tenarai_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenarai_numerology ENABLE ROW LEVEL SECURITY;

-- tenarai_readings policies
CREATE POLICY "Users can view their own readings"
  ON tenarai_readings
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own readings"
  ON tenarai_readings
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own readings"
  ON tenarai_readings
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own readings"
  ON tenarai_readings
  FOR DELETE
  USING (auth.uid() = user_id);

-- tenarai_numerology policies
CREATE POLICY "Users can view their own numerology"
  ON tenarai_numerology
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own numerology"
  ON tenarai_numerology
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own numerology"
  ON tenarai_numerology
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own numerology"
  ON tenarai_numerology
  FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- Indexes
-- ============================================

-- Index for efficient user-based queries
CREATE INDEX idx_readings_user_id ON tenarai_readings(user_id);
CREATE INDEX idx_readings_created_at ON tenarai_readings(created_at DESC);
CREATE INDEX idx_readings_user_created ON tenarai_readings(user_id, created_at DESC);

CREATE INDEX idx_numerology_user_id ON tenarai_numerology(user_id);
CREATE INDEX idx_numerology_created_at ON tenarai_numerology(created_at DESC);
CREATE INDEX idx_numerology_user_created ON tenarai_numerology(user_id, created_at DESC);
CREATE INDEX idx_numerology_birth_date ON tenarai_numerology(birth_date);

-- ============================================
-- Updated_at trigger function
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_tenarai_readings_updated_at
  BEFORE UPDATE ON tenarai_readings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tenarai_numerology_updated_at
  BEFORE UPDATE ON tenarai_numerology
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
