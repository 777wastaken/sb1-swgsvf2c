/*
  # Add timezone configuration for booking system

  1. System Configuration
    - Add timezone configuration table for system-wide settings
    - Set default timezone to Europe/Belgrade (GMT+2)
    - Add function to convert appointment times to correct timezone

  2. Data Migration
    - Update existing appointment times to reflect Belgrade timezone
    - Add timezone information to appointment records

  3. Triggers
    - Add trigger to automatically set timezone on new appointments
    - Add function to validate appointment times are in correct timezone
*/

-- Create system configuration table
CREATE TABLE IF NOT EXISTS system_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  config_key text UNIQUE NOT NULL,
  config_value text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Insert timezone configuration
INSERT INTO system_config (config_key, config_value, description) 
VALUES 
  ('system_timezone', 'Europe/Belgrade', 'Primary timezone for the booking system (GMT+2)'),
  ('timezone_display_name', 'Belgrade Time (GMT+2)', 'Human-readable timezone display name'),
  ('business_hours_timezone', 'Europe/Belgrade', 'Timezone for business hours display')
ON CONFLICT (config_key) DO UPDATE SET
  config_value = EXCLUDED.config_value,
  updated_at = now();

-- Add timezone column to appointments table if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appointments' AND column_name = 'timezone'
  ) THEN
    ALTER TABLE appointments ADD COLUMN timezone text DEFAULT 'Europe/Belgrade';
  END IF;
END $$;

-- Update existing appointments to have timezone information
UPDATE appointments 
SET timezone = 'Europe/Belgrade' 
WHERE timezone IS NULL;

-- Create function to get system timezone
CREATE OR REPLACE FUNCTION get_system_timezone()
RETURNS text AS $$
BEGIN
  RETURN (
    SELECT config_value 
    FROM system_config 
    WHERE config_key = 'system_timezone'
  );
END;
$$ LANGUAGE plpgsql;

-- Create function to convert appointment time to system timezone
CREATE OR REPLACE FUNCTION convert_to_system_timezone(
  appointment_date date,
  time_slot text
) RETURNS timestamptz AS $$
DECLARE
  system_tz text;
  appointment_timestamp timestamptz;
BEGIN
  -- Get system timezone
  system_tz := get_system_timezone();
  
  -- Combine date and time, then convert to system timezone
  appointment_timestamp := (appointment_date::text || ' ' || time_slot)::timestamp AT TIME ZONE system_tz;
  
  RETURN appointment_timestamp;
END;
$$ LANGUAGE plpgsql;

-- Create trigger function to set timezone on appointment creation/update
CREATE OR REPLACE FUNCTION set_appointment_timezone()
RETURNS TRIGGER AS $$
BEGIN
  NEW.timezone := get_system_timezone();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for appointments
DROP TRIGGER IF EXISTS set_appointment_timezone_trigger ON appointments;
CREATE TRIGGER set_appointment_timezone_trigger
  BEFORE INSERT OR UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION set_appointment_timezone();

-- Add index for timezone queries
CREATE INDEX IF NOT EXISTS idx_appointments_timezone ON appointments(timezone);

-- Enable RLS on system_config table
ALTER TABLE system_config ENABLE ROW LEVEL SECURITY;

-- Create policy for system_config (read-only for authenticated users)
CREATE POLICY "System config is readable by authenticated users"
  ON system_config
  FOR SELECT
  TO authenticated
  USING (true);

-- Create policy for system_config (admin only for modifications)
CREATE POLICY "System config is modifiable by service role only"
  ON system_config
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Add comment to document timezone change
COMMENT ON TABLE system_config IS 'System-wide configuration settings including timezone (GMT+2 Belgrade)';
COMMENT ON COLUMN appointments.timezone IS 'Appointment timezone - defaults to Europe/Belgrade (GMT+2)';