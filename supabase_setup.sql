-- =============================================================================
-- SUPABASE QMS BANKING SYSTEM DATABASE SETUP
-- Project: QMS-OPSI (Queue Management System - OPSI)
-- =============================================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- CUSTOM TYPES
-- =============================================================================

-- Drop existing types if they exist (for re-runs)
DROP TYPE IF EXISTS customer_type CASCADE;
DROP TYPE IF EXISTS account_type CASCADE;
DROP TYPE IF EXISTS transaction_type CASCADE;
DROP TYPE IF EXISTS transaction_category CASCADE;
DROP TYPE IF EXISTS transaction_status CASCADE;
DROP TYPE IF EXISTS service_category CASCADE;
DROP TYPE IF EXISTS queue_status CASCADE;
DROP TYPE IF EXISTS appointment_status CASCADE;
DROP TYPE IF EXISTS staff_role CASCADE;
DROP TYPE IF EXISTS counter_status CASCADE;
DROP TYPE IF EXISTS branch_status CASCADE;
DROP TYPE IF EXISTS document_status CASCADE;
DROP TYPE IF EXISTS notification_status CASCADE;

-- Create custom types
CREATE TYPE customer_type AS ENUM ('individual', 'corporate', 'priority', 'private');
CREATE TYPE account_type AS ENUM ('savings', 'checking', 'deposit', 'loan', 'credit');
CREATE TYPE transaction_type AS ENUM ('debit', 'credit');
CREATE TYPE transaction_category AS ENUM ('deposit', 'withdrawal', 'transfer', 'payment', 'fee', 'interest');
CREATE TYPE transaction_status AS ENUM ('pending', 'completed', 'failed', 'reversed');
CREATE TYPE service_category AS ENUM ('teller', 'customer_service', 'priority_banking', 'corporate_banking');
CREATE TYPE queue_status AS ENUM ('waiting', 'called', 'serving', 'completed', 'no_show', 'cancelled');
CREATE TYPE appointment_status AS ENUM ('scheduled', 'confirmed', 'checked_in', 'completed', 'cancelled', 'no_show', 'rescheduled');
CREATE TYPE staff_role AS ENUM ('teller', 'customer_service', 'supervisor', 'manager', 'admin');
CREATE TYPE counter_status AS ENUM ('open', 'closed', 'maintenance', 'break');
CREATE TYPE branch_status AS ENUM ('active', 'maintenance', 'closed');
CREATE TYPE document_status AS ENUM ('pending', 'verified', 'rejected');
CREATE TYPE notification_status AS ENUM ('pending', 'sent', 'delivered', 'failed');

-- =============================================================================
-- MAIN TABLES
-- =============================================================================

-- Branches table (create first as it's referenced by others)
CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(20) DEFAULT 'sub' CHECK (type IN ('main', 'sub', 'unit', 'mobile')),
  region VARCHAR(100),
  address JSONB NOT NULL DEFAULT '{}',
  coordinates JSONB NOT NULL DEFAULT '{}',
  phone VARCHAR(20),
  email VARCHAR(255),
  manager UUID,
  operational_hours JSONB NOT NULL DEFAULT '{}',
  services TEXT[] DEFAULT '{}',
  facilities TEXT[] DEFAULT '{}',
  capacity JSONB NOT NULL DEFAULT '{}',
  status branch_status DEFAULT 'active',
  current_stats JSONB DEFAULT '{"totalQueue": 0, "averageWaitTime": 0, "busyCounters": 0, "totalCounters": 0}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Staff table
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  position VARCHAR(100),
  department VARCHAR(100),
  branch_id UUID REFERENCES branches(id),
  role staff_role NOT NULL,
  level VARCHAR(20) DEFAULT 'junior' CHECK (level IN ('junior', 'senior', 'lead', 'manager')),
  permissions TEXT[] DEFAULT '{}',
  skills TEXT[] DEFAULT '{}',
  certifications TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  hire_date DATE NOT NULL,
  last_login TIMESTAMP WITH TIME ZONE,
  working_hours JSONB NOT NULL DEFAULT '{}',
  daily_target JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cif VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  identity_type VARCHAR(20) NOT NULL,
  identity_number VARCHAR(50) NOT NULL,
  address JSONB NOT NULL DEFAULT '{}',
  birth_date DATE NOT NULL,
  gender CHAR(1) CHECK (gender IN ('M', 'F')),
  marital_status VARCHAR(20) CHECK (marital_status IN ('single', 'married', 'divorced', 'widowed')),
  occupation VARCHAR(100),
  monthly_income DECIMAL(15,2),
  customer_type customer_type NOT NULL DEFAULT 'individual',
  registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'blocked')),
  preferred_branch UUID REFERENCES branches(id),
  risk_profile VARCHAR(20) DEFAULT 'low' CHECK (risk_profile IN ('low', 'medium', 'high')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category service_category NOT NULL,
  subcategory VARCHAR(100),
  description TEXT,
  queue_prefix VARCHAR(5) NOT NULL,
  estimated_duration INTEGER NOT NULL, -- minutes
  max_duration INTEGER NOT NULL,
  requires_appointment BOOLEAN DEFAULT false,
  requires_documents BOOLEAN DEFAULT false,
  required_documents TEXT[] DEFAULT '{}',
  eligible_customer_types customer_type[] DEFAULT '{}',
  fee DECIMAL(10,2) DEFAULT 0,
  priority_level INTEGER DEFAULT 3 CHECK (priority_level BETWEEN 1 AND 5),
  is_active BOOLEAN DEFAULT true,
  available_channels TEXT[] DEFAULT '{}',
  working_hours JSONB,
  prerequisites TEXT[] DEFAULT '{}',
  business_rules JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Counters table
CREATE TABLE IF NOT EXISTS counters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  counter_id VARCHAR(10) NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('teller', 'customer_service', 'priority', 'corporate')),
  service_categories TEXT[] DEFAULT '{}',
  status counter_status DEFAULT 'closed',
  current_staff UUID REFERENCES staff(id),
  current_customer UUID,
  queue_assigned TEXT[] DEFAULT '{}',
  capabilities TEXT[] DEFAULT '{}',
  last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  daily_stats JSONB DEFAULT '{"customersServed": 0, "totalTransactions": 0, "totalAmount": 0, "averageServiceTime": 0}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(branch_id, counter_id)
);

-- Accounts table
CREATE TABLE IF NOT EXISTS accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_number VARCHAR(20) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id) NOT NULL,
  product_code VARCHAR(20),
  product_name VARCHAR(255),
  account_type account_type NOT NULL,
  currency VARCHAR(3) DEFAULT 'IDR',
  balance DECIMAL(15,2) DEFAULT 0,
  available_balance DECIMAL(15,2) DEFAULT 0,
  hold_amount DECIMAL(15,2) DEFAULT 0,
  interest_rate DECIMAL(5,4) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'dormant', 'closed', 'blocked')),
  open_date DATE DEFAULT CURRENT_DATE,
  last_transaction_date TIMESTAMP WITH TIME ZONE,
  branch_id UUID REFERENCES branches(id),
  officer_id UUID REFERENCES staff(id),
  is_joint_account BOOLEAN DEFAULT false,
  joint_account_holders UUID[] DEFAULT '{}',
  minimum_balance DECIMAL(15,2) DEFAULT 0,
  overdraft_limit DECIMAL(15,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Queue items table
CREATE TABLE IF NOT EXISTS queue_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  queue_number VARCHAR(20) NOT NULL,
  ticket_number VARCHAR(20) NOT NULL,
  customer_id UUID REFERENCES customers(id),
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  customer_type VARCHAR(20) DEFAULT 'walk_in' CHECK (customer_type IN ('walk_in', 'appointment', 'priority', 'corporate')),
  service_id UUID REFERENCES services(id) NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  service_category service_category NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  branch_name VARCHAR(255) NOT NULL,
  priority INTEGER DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
  estimated_time INTEGER NOT NULL,
  actual_wait_time INTEGER,
  status queue_status DEFAULT 'waiting',
  counter_id UUID REFERENCES counters(id),
  staff_id UUID REFERENCES staff(id),
  staff_name VARCHAR(255),
  booking_id UUID,
  called_at TIMESTAMP WITH TIME ZONE,
  served_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  cancellation_reason TEXT,
  notes TEXT,
  documents TEXT[] DEFAULT '{}',
  estimated_completion TIMESTAMP WITH TIME ZONE,
  customer_rating INTEGER CHECK (customer_rating BETWEEN 1 AND 5),
  service_feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_number VARCHAR(20) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  service_id UUID REFERENCES services(id) NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  branch_name VARCHAR(255) NOT NULL,
  appointment_date DATE NOT NULL,
  time_slot JSONB NOT NULL DEFAULT '{}',
  estimated_duration INTEGER NOT NULL,
  status appointment_status DEFAULT 'scheduled',
  queue_id UUID REFERENCES queue_items(id),
  staff_id UUID REFERENCES staff(id),
  counter_id UUID REFERENCES counters(id),
  required_documents TEXT[] DEFAULT '{}',
  customer_notes TEXT,
  staff_notes TEXT,
  qr_code VARCHAR(255) NOT NULL,
  reminders_sent TIMESTAMP WITH TIME ZONE[] DEFAULT '{}',
  confirmed_at TIMESTAMP WITH TIME ZONE,
  checked_in_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  rescheduled_from UUID,
  cancellation_reason TEXT,
  priority INTEGER DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID REFERENCES accounts(id) NOT NULL,
  customer_id UUID REFERENCES customers(id) NOT NULL,
  type transaction_type NOT NULL,
  category transaction_category NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  balance DECIMAL(15,2) NOT NULL,
  description TEXT NOT NULL,
  reference_number VARCHAR(50) UNIQUE NOT NULL,
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('teller', 'atm', 'mobile', 'internet', 'kiosk')),
  branch_id UUID REFERENCES branches(id),
  teller_id UUID REFERENCES staff(id),
  counterparty_account VARCHAR(20),
  counterparty_name VARCHAR(255),
  fee DECIMAL(10,2) DEFAULT 0,
  status transaction_status DEFAULT 'pending',
  authorization_code VARCHAR(50),
  processed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  value_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('savings', 'deposit', 'loan', 'credit_card', 'investment', 'insurance')),
  type VARCHAR(100),
  description TEXT,
  features TEXT[] DEFAULT '{}',
  benefits TEXT[] DEFAULT '{}',
  requirements JSONB NOT NULL DEFAULT '{}',
  terms JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  launch_date DATE DEFAULT CURRENT_DATE,
  target_segment TEXT[] DEFAULT '{}',
  sales_targets JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  customer_id UUID REFERENCES customers(id) NOT NULL,
  service_id UUID REFERENCES services(id),
  appointment_id UUID REFERENCES appointments(id),
  file_url TEXT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  status document_status DEFAULT 'pending',
  verified_by UUID REFERENCES staff(id),
  verified_at TIMESTAMP WITH TIME ZONE,
  rejection_reason TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expiry_date DATE,
  is_required BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL,
  recipient VARCHAR(255) NOT NULL,
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('sms', 'email', 'push', 'whatsapp')),
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  data JSONB,
  status notification_status DEFAULT 'pending',
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  retry_count INTEGER DEFAULT 0,
  scheduled_for TIMESTAMP WITH TIME ZONE,
  queue_id UUID REFERENCES queue_items(id),
  appointment_id UUID REFERENCES appointments(id),
  customer_id UUID REFERENCES customers(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  service_id UUID REFERENCES services(id),
  staff_id UUID REFERENCES staff(id),
  metrics JSONB NOT NULL DEFAULT '{}',
  hourly_breakdown JSONB,
  service_breakdown JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(date, branch_id, service_id, staff_id)
);

-- Business rules table
CREATE TABLE IF NOT EXISTS business_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  rules JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  effective_from DATE DEFAULT CURRENT_DATE,
  effective_to DATE,
  created_by UUID REFERENCES staff(id),
  approved_by UUID REFERENCES staff(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- System configuration table
CREATE TABLE IF NOT EXISTS system_configurations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  branch_id UUID REFERENCES branches(id) NOT NULL,
  queue_settings JSONB NOT NULL DEFAULT '{}',
  display_settings JSONB NOT NULL DEFAULT '{}',
  notification_settings JSONB NOT NULL DEFAULT '{}',
  security_settings JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(branch_id)
);

-- =============================================================================
-- INDEXES FOR PERFORMANCE
-- =============================================================================

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_customers_cif ON customers(cif);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_customer_type ON customers(customer_type);
CREATE INDEX IF NOT EXISTS idx_queue_items_status ON queue_items(status);
CREATE INDEX IF NOT EXISTS idx_queue_items_branch_id ON queue_items(branch_id);
CREATE INDEX IF NOT EXISTS idx_queue_items_created_at ON queue_items(created_at);
CREATE INDEX IF NOT EXISTS idx_queue_items_service_category ON queue_items(service_category);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_branch_id ON appointments(branch_id);
CREATE INDEX IF NOT EXISTS idx_transactions_account_id ON transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_analytics_date_branch ON analytics(date, branch_id);
CREATE INDEX IF NOT EXISTS idx_staff_branch_id ON staff(branch_id);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_counters_branch_id ON counters(branch_id);

-- =============================================================================
-- FOREIGN KEY CONSTRAINTS
-- =============================================================================

-- Add foreign key constraints (some may already exist)
ALTER TABLE branches ADD CONSTRAINT IF NOT EXISTS fk_branches_manager FOREIGN KEY (manager) REFERENCES staff(id);
ALTER TABLE appointments ADD CONSTRAINT IF NOT EXISTS fk_appointments_rescheduled_from FOREIGN KEY (rescheduled_from) REFERENCES appointments(id);

-- =============================================================================
-- TRIGGERS FOR UPDATED_AT COLUMNS
-- =============================================================================

-- Create function for updating updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
DROP TRIGGER IF EXISTS update_customers_updated_at ON customers;
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_branches_updated_at ON branches;
CREATE TRIGGER update_branches_updated_at BEFORE UPDATE ON branches FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_staff_updated_at ON staff;
CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_services_updated_at ON services;
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_counters_updated_at ON counters;
CREATE TRIGGER update_counters_updated_at BEFORE UPDATE ON counters FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_accounts_updated_at ON accounts;
CREATE TRIGGER update_accounts_updated_at BEFORE UPDATE ON accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_queue_items_updated_at ON queue_items;
CREATE TRIGGER update_queue_items_updated_at BEFORE UPDATE ON queue_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_transactions_updated_at ON transactions;
CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_products_updated_at ON products;
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_documents_updated_at ON documents;
CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON documents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_notifications_updated_at ON notifications;
CREATE TRIGGER update_notifications_updated_at BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_analytics_updated_at ON analytics;
CREATE TRIGGER update_analytics_updated_at BEFORE UPDATE ON analytics FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_business_rules_updated_at ON business_rules;
CREATE TRIGGER update_business_rules_updated_at BEFORE UPDATE ON business_rules FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_system_configurations_updated_at ON system_configurations;
CREATE TRIGGER update_system_configurations_updated_at BEFORE UPDATE ON system_configurations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- INITIAL SAMPLE DATA
-- =============================================================================

-- Insert sample branch
INSERT INTO branches (id, code, name, type, region, address, coordinates, phone, email, operational_hours, services, facilities, capacity) VALUES 
(uuid_generate_v4(), 'MAIN', 'Main Branch Jakarta', 'main', 'Jakarta', 
 '{"street": "Jl. Sudirman No. 1", "city": "Jakarta", "province": "DKI Jakarta", "postalCode": "10110"}',
 '{"lat": -6.2088, "lng": 106.8456}',
 '021-2300046', 'main@bank.co.id',
 '{"weekdays": {"open": "08:00", "close": "15:00"}, "saturday": {"open": "08:00", "close": "12:00"}, "sunday": {"open": "00:00", "close": "00:00"}}',
 ARRAY['teller', 'customer_service', 'priority_banking', 'corporate_banking'],
 ARRAY['Parking', 'ATM', 'Wheelchair Access', 'Prayer Room', 'WiFi'],
 '{"counters": 12, "waitingArea": 50, "parking": 20}'
) ON CONFLICT (code) DO NOTHING;

-- Insert sample services
INSERT INTO services (code, name, category, subcategory, description, queue_prefix, estimated_duration, max_duration, requires_appointment, eligible_customer_types, fee, priority_level, available_channels, business_rules) VALUES 
('T001', 'Cash Deposit', 'teller', 'cash_transaction', 'Deposit cash to account', 'A', 5, 10, false, ARRAY['individual', 'corporate', 'priority', 'private']::customer_type[], 0, 3, ARRAY['branch', 'kiosk'], '{"maxAmount": 100000000}'),
('T002', 'Cash Withdrawal', 'teller', 'cash_transaction', 'Withdraw cash from account', 'A', 3, 8, false, ARRAY['individual', 'corporate', 'priority', 'private']::customer_type[], 0, 3, ARRAY['branch', 'kiosk'], '{"maxAmount": 50000000}'),
('CS001', 'Account Opening', 'customer_service', 'account_management', 'Open new savings account', 'C', 20, 45, true, ARRAY['individual', 'corporate']::customer_type[], 0, 2, ARRAY['branch'], '{"minAge": 17, "requiredDocuments": ["KTP", "NPWP"]}'),
('PB001', 'Investment Consultation', 'priority_banking', 'investment', 'Investment advisory service', 'P', 45, 90, true, ARRAY['priority', 'private']::customer_type[], 0, 1, ARRAY['branch'], '{"minBalance": 500000000}'),
('CB001', 'Corporate Lending', 'corporate_banking', 'lending', 'Corporate credit facility', 'CB', 60, 120, true, ARRAY['corporate']::customer_type[], 0, 1, ARRAY['branch'], '{"minTurnover": 10000000000}')
ON CONFLICT (code) DO NOTHING;

-- Insert sample staff
INSERT INTO staff (employee_id, name, email, phone, position, department, branch_id, role, level, skills, is_active, hire_date, working_hours) VALUES 
('EMP001', 'John Smith', 'john.smith@bank.co.id', '081234567890', 'Senior Teller', 'Operations', (SELECT id FROM branches WHERE code = 'MAIN'), 'teller', 'senior', ARRAY['cash_handling', 'customer_service'], true, '2020-01-15', '{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "startTime": "08:00", "endTime": "15:00"}'),
('EMP002', 'Sarah Johnson', 'sarah.johnson@bank.co.id', '081234567891', 'Customer Service Representative', 'Customer Service', (SELECT id FROM branches WHERE code = 'MAIN'), 'customer_service', 'senior', ARRAY['account_opening', 'product_consultation'], true, '2019-03-20', '{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "startTime": "08:00", "endTime": "15:00"}'),
('EMP003', 'Michael Brown', 'michael.brown@bank.co.id', '081234567892', 'Relationship Manager', 'Priority Banking', (SELECT id FROM branches WHERE code = 'MAIN'), 'supervisor', 'manager', ARRAY['wealth_management', 'investment_advisory'], true, '2018-05-10', '{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "startTime": "09:00", "endTime": "17:00"}')
ON CONFLICT (employee_id) DO NOTHING;

-- Insert sample counters
INSERT INTO counters (counter_id, branch_id, type, service_categories, status, capabilities) VALUES 
('01', (SELECT id FROM branches WHERE code = 'MAIN'), 'teller', ARRAY['teller'], 'open', ARRAY['cash_handling', 'basic_transactions']),
('02', (SELECT id FROM branches WHERE code = 'MAIN'), 'teller', ARRAY['teller'], 'open', ARRAY['cash_handling', 'basic_transactions']),
('03', (SELECT id FROM branches WHERE code = 'MAIN'), 'customer_service', ARRAY['customer_service'], 'open', ARRAY['account_opening', 'product_consultation']),
('04', (SELECT id FROM branches WHERE code = 'MAIN'), 'priority', ARRAY['priority_banking'], 'open', ARRAY['wealth_management', 'investment_advisory']),
('05', (SELECT id FROM branches WHERE code = 'MAIN'), 'corporate', ARRAY['corporate_banking'], 'open', ARRAY['corporate_lending', 'cash_management'])
ON CONFLICT (branch_id, counter_id) DO NOTHING;

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================

-- Enable RLS on sensitive tables
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE queue_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policies for customers (customers can only see their own data)
CREATE POLICY "Customers can view own data" ON customers FOR SELECT USING (auth.uid()::text = id::text);
CREATE POLICY "Customers can update own data" ON customers FOR UPDATE USING (auth.uid()::text = id::text);

-- Create policies for queue_items (public read for kiosk, staff can manage)
CREATE POLICY "Public can create queue items" ON queue_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view queue items" ON queue_items FOR SELECT USING (true);
CREATE POLICY "Staff can update queue items" ON queue_items FOR UPDATE USING (true);

-- Create policies for appointments (customers can manage their own, staff can manage all)
CREATE POLICY "Customers can manage own appointments" ON appointments FOR ALL USING (auth.uid()::text = customer_id::text);
CREATE POLICY "Staff can manage all appointments" ON appointments FOR ALL USING (true);

-- =============================================================================
-- COMPLETION MESSAGE
-- =============================================================================

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Show completion message
SELECT 'QMS-OPSI Database Setup Complete! 🎉' AS message,
       'Tables Created: ' || count(*) AS table_count
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
AND table_name IN ('branches', 'staff', 'customers', 'services', 'counters', 'accounts', 'queue_items', 'appointments', 'transactions', 'products', 'documents', 'notifications', 'analytics', 'business_rules', 'system_configurations');
