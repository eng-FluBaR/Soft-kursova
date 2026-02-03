-- Migration: 002_create_projects.sql
-- Creates projects table for 3D printing projects

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  budget DECIMAL(10, 2),
  budget_spent DECIMAL(10, 2) DEFAULT 0,
  materials TEXT[],
  estimated_hours INTEGER,
  actual_hours INTEGER,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_projects_creator ON projects(created_by);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all projects
CREATE POLICY "Anyone can read projects" 
  ON projects FOR SELECT 
  USING (true);

-- Policy: Users can only modify their own projects
CREATE POLICY "Users can modify their projects" 
  ON projects FOR UPDATE 
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = created_by);

-- Policy: Users can delete their own projects
CREATE POLICY "Users can delete their projects" 
  ON projects FOR DELETE 
  USING (auth.uid() = created_by);

-- Policy: Authenticated users can create projects
CREATE POLICY "Authenticated users can create projects" 
  ON projects FOR INSERT 
  WITH CHECK (auth.uid() = created_by);
