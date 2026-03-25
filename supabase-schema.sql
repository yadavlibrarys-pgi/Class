-- ============================================
-- CWA SCIENCE CLASSES - Supabase SQL Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. ADMIN AUTH TABLE
-- ============================================
CREATE TABLE admin_auth (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  password TEXT NOT NULL,
  token TEXT NOT NULL DEFAULT uuid_generate_v4()::TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default admin (password: admin123 - CHANGE THIS AFTER FIRST LOGIN!)
INSERT INTO admin_auth (password, token) VALUES ('admin123', uuid_generate_v4()::TEXT);

-- ============================================
-- 2. SITE SETTINGS TABLE
-- ============================================
CREATE TABLE site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  logo_text TEXT DEFAULT 'CWA Science Classes',
  logo_subtitle TEXT DEFAULT 'By Abhishek Sir',
  phone TEXT DEFAULT '+91 99052 09965',
  email TEXT DEFAULT '',
  address TEXT DEFAULT 'Godavari Complex, Patel High School, Mahesheshkunt',
  youtube_link TEXT DEFAULT '',
  instagram_link TEXT DEFAULT '',
  facebook_link TEXT DEFAULT '',
  telegram_link TEXT DEFAULT '',
  map_embed_url TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings
INSERT INTO site_settings (logo_text, logo_subtitle, phone, address) 
VALUES ('CWA Science Classes', 'By Abhishek Sir', '+91 99052 09965', 'Godavari Complex, Patel High School, Mahesheshkunt');

-- ============================================
-- 3. HERO SLIDES TABLE
-- ============================================
CREATE TABLE hero_slides (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  image_url TEXT DEFAULT '',
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  button_text TEXT DEFAULT 'Explore Classes',
  button_link TEXT DEFAULT '/classes',
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default slides
INSERT INTO hero_slides (title, subtitle, button_text, button_link, sort_order) VALUES
('CWA Science Classes', 'Bihar Board Class 9-12 | Physics, Chemistry & Maths by Abhishek Sir', 'Explore Classes', '/classes', 1),
('Quality Education for Bihar Board', 'Join the best science coaching in Mahesheshkunt', 'Join Now', '/classes', 2);

-- ============================================
-- 4. NOTICES TABLE (Ticker)
-- ============================================
CREATE TABLE notices (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  text TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default notices
INSERT INTO notices (text) VALUES
('Welcome to CWA Science Classes! New batch starting soon for Class 9-12.'),
('Admissions open for 2026 session. Contact: +91 99052 09965');

-- ============================================
-- 5. NOTIFICATIONS TABLE (Popup)
-- ============================================
CREATE TABLE notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT DEFAULT '',
  type TEXT DEFAULT 'info',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 6. BANNERS TABLE
-- ============================================
CREATE TABLE banners (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  badge TEXT DEFAULT '',
  bg_color TEXT DEFAULT 'linear-gradient(135deg, #e53e3e, #c53030)',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default banner
INSERT INTO banners (title, description, badge, bg_color) VALUES
('New Batch Starting!', 'Class 9-12 Bihar Board - Physics, Chemistry & Maths. Limited seats available!', 'NEW', 'linear-gradient(135deg, #e53e3e, #c53030)'),
('Upcoming: Class 12 Revision', 'Special revision batch for Class 12 Board exam preparation', 'UPCOMING', 'linear-gradient(135deg, #1e3a5f, #2c5282)');

-- ============================================
-- 7. CLASS VIDEOS TABLE
-- ============================================
CREATE TABLE class_videos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  class_name TEXT NOT NULL,
  subject TEXT NOT NULL,
  title TEXT NOT NULL,
  video_url TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 8. PDFs TABLE
-- ============================================
CREATE TABLE pdfs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  class_name TEXT NOT NULL,
  subject TEXT NOT NULL,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 9. STUDENTS TABLE
-- ============================================
CREATE TABLE students (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  class_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT DEFAULT '',
  guardian_name TEXT DEFAULT '',
  address TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 10. RESULTS TABLE
-- ============================================
CREATE TABLE results (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_name TEXT NOT NULL,
  class_name TEXT NOT NULL,
  subject TEXT NOT NULL,
  mobile TEXT NOT NULL,
  test_name TEXT NOT NULL,
  total_marks INT NOT NULL DEFAULT 100,
  obtained_marks INT NOT NULL DEFAULT 0,
  percentage DECIMAL(5,1) DEFAULT 0,
  remarks TEXT DEFAULT '',
  is_public BOOLEAN DEFAULT FALSE,
  visible_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 11. RESULT VIEWS TABLE (Track who viewed results)
-- ============================================
CREATE TABLE result_views (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_name TEXT NOT NULL,
  class_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  viewed_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 12. GALLERY TABLE
-- ============================================
CREATE TABLE gallery (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  image_url TEXT NOT NULL,
  title TEXT DEFAULT '',
  category TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE admin_auth ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pdfs ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE result_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read/write for all tables (since we use password-based auth)
-- In production, you may want to restrict this further

CREATE POLICY "Allow all for admin_auth" ON admin_auth FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for site_settings" ON site_settings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for hero_slides" ON hero_slides FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for notices" ON notices FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for notifications" ON notifications FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for banners" ON banners FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for class_videos" ON class_videos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for pdfs" ON pdfs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for students" ON students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for results" ON results FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for result_views" ON result_views FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for gallery" ON gallery FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- STORAGE BUCKETS (Run separately if needed)
-- ============================================
-- Go to Supabase Dashboard > Storage > Create bucket:
-- 1. Bucket name: "pdfs" (Public)
-- 2. Bucket name: "gallery" (Public)
-- Make both buckets PUBLIC for file access

-- ============================================
-- DONE! Default admin password: admin123
-- IMPORTANT: Change this after first login!
-- ============================================
