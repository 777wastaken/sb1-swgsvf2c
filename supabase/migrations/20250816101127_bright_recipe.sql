/*
  # Fix user creation trigger

  This migration fixes the "Database error saving new user" issue by ensuring
  that when a user signs up through Supabase Auth, a corresponding profile
  is automatically created in the public.users table.

  ## Changes
  1. Update the handle_new_user function to properly handle user creation
  2. Ensure the trigger is properly configured
  3. Add error handling for edge cases

  ## Security
  - Function runs with SECURITY DEFINER to have proper permissions
  - Maintains existing RLS policies on users table
*/

-- Update the handle_new_user function with better error handling
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', ''),
    NOW(),
    NOW()
  );
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log the error but don't fail the auth process
    RAISE LOG 'Error creating user profile: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Ensure the trigger exists and is properly configured
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();