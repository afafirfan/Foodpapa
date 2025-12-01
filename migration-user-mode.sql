-- Add user_mode column to orders table
ALTER TABLE orders ADD COLUMN user_mode TEXT DEFAULT 'elderly';

-- Create index for better performance
CREATE INDEX idx_orders_user_mode ON orders(user_mode);