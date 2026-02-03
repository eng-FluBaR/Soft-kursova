-- Migration: 005_add_relationships_and_triggers.sql
-- Adds relationships and auto-update triggers

-- Create trigger function for auto-updating updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (new.id, new.email, 'user');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger the function every time a user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create view for user statistics
CREATE OR REPLACE VIEW user_statistics AS
SELECT 
  p.id,
  p.full_name,
  p.username,
  COUNT(DISTINCT pr.id) as total_projects,
  COUNT(DISTINCT CASE WHEN pr.status = 'completed' THEN pr.id END) as completed_projects,
  COUNT(DISTINCT o.id) as total_orders,
  COUNT(DISTINCT rv.id) as total_reviews,
  COALESCE(SUM(CASE WHEN pr.status = 'completed' THEN pr.budget ELSE 0 END), 0) as revenue
FROM profiles p
LEFT JOIN projects pr ON p.id = pr.created_by
LEFT JOIN orders o ON p.id = o.user_id
LEFT JOIN reviews rv ON p.id = rv.user_id
GROUP BY p.id, p.full_name, p.username;

-- Create view for project statistics
CREATE OR REPLACE VIEW project_statistics AS
SELECT 
  p.id,
  p.title,
  p.created_by,
  COUNT(DISTINCT o.id) as total_orders,
  COUNT(DISTINCT rv.id) as total_reviews,
  AVG(rv.rating) as average_rating,
  SUM(o.total_price) as total_revenue
FROM projects p
LEFT JOIN orders o ON p.id = o.project_id
LEFT JOIN reviews rv ON p.id = rv.project_id
GROUP BY p.id, p.title, p.created_by;
