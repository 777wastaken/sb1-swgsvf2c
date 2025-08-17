/*
  # Add Screenshot Reviews to Database

  1. New Data
    - Add 4 specific reviews from the provided screenshot
    - All reviews are 5-star ratings with verified status
    - Maintain exact text content and dates from screenshot

  2. Data Details
    - Kacper: "Najbolj" - 10 Aug 2025
    - Tilen: "Top" - 10 Aug 2025
    - Ziga: (no text) - 8 Jul 2025
    - Nik: "najjaci cut iskr pa se za to ceno 10/10" - 22 Jun 2025

  3. Security
    - All reviews marked as verified since they're from actual customers
    - Maintains existing RLS policies
*/

-- Insert the specific reviews from the screenshot
INSERT INTO reviews (id, user_id, name, rating, text, is_verified, created_at) VALUES
  (
    gen_random_uuid(),
    NULL,
    'Kacper',
    5,
    'Najbolj',
    true,
    '2025-08-10 12:00:00+00'
  ),
  (
    gen_random_uuid(),
    NULL,
    'Tilen',
    5,
    'Top',
    true,
    '2025-08-10 14:30:00+00'
  ),
  (
    gen_random_uuid(),
    NULL,
    'Ziga',
    5,
    '',
    true,
    '2025-07-08 16:15:00+00'
  ),
  (
    gen_random_uuid(),
    NULL,
    'Nik',
    5,
    'najjaci cut iskr pa se za to ceno 10/10',
    true,
    '2025-06-22 11:45:00+00'
  )
ON CONFLICT (id) DO NOTHING;