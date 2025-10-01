-- AWS Redshift schema for Team Leave Calendar
-- Run this script in your Redshift cluster query editor or via AWS CLI

-- Create the team_leave schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS team_leave;

-- Create users table
CREATE TABLE IF NOT EXISTS team_leave.users (
  email VARCHAR(255) PRIMARY KEY,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  team VARCHAR(100) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'member',
  created_at TIMESTAMP NOT NULL DEFAULT GETDATE(),
  updated_at TIMESTAMP NOT NULL DEFAULT GETDATE()
);

-- Create leaves table
CREATE TABLE IF NOT EXISTS team_leave.leaves (
  leave_id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  leave_type VARCHAR(50) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration DECIMAL(5,2) NOT NULL,
  reason VARCHAR(1000),
  status VARCHAR(50) NOT NULL DEFAULT 'approved',
  created_at TIMESTAMP NOT NULL DEFAULT GETDATE(),
  updated_at TIMESTAMP NOT NULL DEFAULT GETDATE(),
  FOREIGN KEY (user_id) REFERENCES team_leave.users(email)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_leaves_user_id ON team_leave.leaves(user_id);
CREATE INDEX IF NOT EXISTS idx_leaves_date_range ON team_leave.leaves(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_leaves_start_date ON team_leave.leaves(start_date);
CREATE INDEX IF NOT EXISTS idx_users_team ON team_leave.users(team);

-- Add constraints
ALTER TABLE team_leave.leaves ADD CONSTRAINT check_leave_type 
  CHECK (leave_type IN ('Annual Leave', 'Sick Leave'));

ALTER TABLE team_leave.leaves ADD CONSTRAINT check_status 
  CHECK (status IN ('approved', 'pending', 'rejected'));

ALTER TABLE team_leave.users ADD CONSTRAINT check_team 
  CHECK (team IN ('Data Engineering', 'Business Intelligence', 'Data Governance', 'Artificial Intelligence', 'Project Management'));

ALTER TABLE team_leave.users ADD CONSTRAINT check_role 
  CHECK (role IN ('member', 'admin'));

-- Grant necessary permissions (adjust as needed for your IAM user/role)
-- GRANT USAGE ON SCHEMA team_leave TO your_db_user;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA team_leave TO your_db_user;

-- Sample data for testing (optional - remove for production)
/*
INSERT INTO team_leave.users (email, password, first_name, team, role) VALUES
  ('john.smith@swin.edu.au', '$2a$12$example_hashed_password', 'John', 'Data Engineering', 'admin'),
  ('jane.doe@swin.edu.au', '$2a$12$example_hashed_password', 'Jane', 'Business Intelligence', 'member');

INSERT INTO team_leave.leaves (leave_id, user_id, leave_type, start_date, end_date, duration, reason, status) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'john.smith@swin.edu.au', 'Annual Leave', '2025-01-15', '2025-01-17', 3, 'Holiday', 'approved'),
  ('550e8400-e29b-41d4-a716-446655440001', 'jane.doe@swin.edu.au', 'Sick Leave', '2025-01-10', '2025-01-10', 1, 'Feeling unwell', 'approved');
*/

-- Verify tables created
SELECT schemaname, tablename 
FROM pg_catalog.pg_tables 
WHERE schemaname = 'team_leave';

COMMIT;
