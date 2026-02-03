-- Migration: 003_create_orders.sql
-- Creates orders table for user orders/transactions

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  order_type TEXT DEFAULT 'print' CHECK (order_type IN ('print', 'consultation', 'support')),
  description TEXT,
  quantity INTEGER DEFAULT 1,
  unit_price DECIMAL(10, 2),
  total_price DECIMAL(10, 2),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')),
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_project ON orders(project_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all orders
CREATE POLICY "Anyone can read orders" 
  ON orders FOR SELECT 
  USING (true);

-- Policy: Users can only update their own orders
CREATE POLICY "Users can update own orders" 
  ON orders FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own orders
CREATE POLICY "Users can delete own orders" 
  ON orders FOR DELETE 
  USING (auth.uid() = user_id);

-- Policy: Authenticated users can create orders
CREATE POLICY "Authenticated users can create orders" 
  ON orders FOR INSERT 
  WITH CHECK (auth.uid() = user_id);
