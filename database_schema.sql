-- =========================================================================
-- ANTIGRAVITY PORTFOLIO DATABASE SCHEMA
-- Target Database: Supabase (PostgreSQL)
-- Description: Complete backend data model for managing personal profile, 
--              professional ecosystem pillars, projects, milestones, and form coms.
-- =========================================================================

-- Clean up existing tables if running a fresh reset
drop table if exists public.contacts cascade;
drop table if exists public.achievements cascade;
drop table if exists public.projects cascade;
drop table if exists public.ecosystem cascade;
drop table if exists public.personal_info cascade;

-- 1. Create personal_info table
create table public.personal_info (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  first_name text not null,
  last_name text not null,
  title text not null,
  headline text not null,
  tagline text not null,
  email text not null,
  location text not null,
  about text not null,
  socials jsonb not null
);

-- 2. Create ecosystem table
create table public.ecosystem (
  id text primary key,
  icon text not null,
  title text not null,
  subtitle text not null,
  description text not null,
  skills text[] not null,
  accent text not null,
  sort_order int default 0
);

-- 3. Create projects table
create table public.projects (
  id serial primary key,
  title text not null,
  description text not null,
  tags text[] not null,
  category text not null, -- 'tech' or 'creative'
  github text,
  featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Create achievements table
create table public.achievements (
  id serial primary key,
  year text not null,
  title text not null,
  description text not null,
  category text not null, -- 'hackathon', 'event', 'certification', 'milestone'
  icon text not null,
  sort_order int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Create contacts table (form submissions)
create table public.contacts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  message text not null
);

-- =========================================================================
-- SECURITY & POLICIES (Row Level Security)
-- =========================================================================

-- Enable RLS on all tables
alter table public.personal_info enable row level security;
alter table public.ecosystem enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;
alter table public.contacts enable row level security;

-- Public READ Access (Anyone can query the portfolio data)
create policy "Allow public read access on personal_info" on public.personal_info for select to public using (true);
create policy "Allow public read access on ecosystem" on public.ecosystem for select to public using (true);
create policy "Allow public read access on projects" on public.projects for select to public using (true);
create policy "Allow public read access on achievements" on public.achievements for select to public using (true);

-- Public WRITE Access for Contact Form submissions (Insert only)
create policy "Allow public insert access on contacts" on public.contacts for insert to public with check (true);

-- =========================================================================
-- INITIAL SEED DATA (Populating with your real details)
-- =========================================================================

-- Insert Personal Info
insert into public.personal_info (name, first_name, last_name, title, headline, tagline, email, location, about, socials)
values (
  'Praveen Kumar',
  'Praveen',
  'Kumar',
  'Cybersecurity Enthusiast & Creative Technologist',
  'Cybersecurity Hands-On Learner | IEEE Member | iSyphor | Student@ACET | Internshala Student Partner (ISP)',
  'Cybersecurity · AI/Data Science · Creative Writing & Filmmaking',
  'praveenkumarcoder.in@gmail.com',
  'Coimbatore, Tamil Nadu, India',
  'As a B.E. Computer Science and Engineering student at Akshaya College of Engineering and Technology, I''m driven by a clear vision to build a future where cybersecurity intelligence and AI-powered data science work hand in hand to protect and empower digital systems. Alongside my technical pursuits, I am a passionate storyteller exploring creative writing and filmmaking.',
  '{"linkedin": "https://www.linkedin.com/in/praveenkumar2305", "github": "https://github.com/Praveen050-tech", "twitter": "https://x.com/iPraveenSaran", "youtube": "https://www.youtube.com/@PraveenCoder", "instagram": "https://www.instagram.com/ipraveensaran/"}'::jsonb
);

-- Insert Ecosystem pillars
insert into public.ecosystem (id, icon, title, subtitle, description, skills, accent, sort_order)
values 
('security', '🛡️', 'Cybersecurity & AI', 'The Sentinel Side', 'Exploring ethical hacking, network security, threat detection, and AI-driven security systems. Building intelligent, resilient defenses for tomorrow''s digital landscape.', array['Ethical Hacking', 'Network Security', 'Python Security Scripting', 'AI Threat Detection', 'SOC Analysis', 'Data Science', 'Shell Scripting', 'C/C++'], 'var(--accent)', 1),
('creative', '🎬', 'Creative Writing & Film', 'The Storyteller Side', 'Weaving narratives through creative writing and filmmaking. Every story is an exploration — from screenplays to visual storytelling that captivates and inspires.', array['Creative Writing', 'Screenwriting', 'Filmmaking', 'Visual Storytelling', 'Content Creation', 'Video Production'], 'var(--accent)', 2);

-- Insert Projects
insert into public.projects (title, description, tags, category, github, featured)
values
('QuickMarkPro', 'An intelligent attendance marking system designed to streamline and automate the process of tracking student attendance using modern web technologies.', array['JavaScript', 'Web App', 'Automation', 'EdTech'], 'tech', 'https://github.com/Praveen050-tech/QuickMarkPro', true),
('SayPayV2', 'A voice-powered payment application that enables seamless transactions through natural voice commands — making digital payments accessible and hands-free.', array['Voice AI', 'Payments', 'FinTech', 'Accessibility'], 'tech', 'https://github.com/Praveen050-tech/SayPayV2', true),
('iSyphor', 'A visionary startup brand — currently in stealth mode. An ambitious concept at the intersection of technology and innovation, poised to disrupt the future.', array['Startup', 'Innovation', 'Stealth', 'Brand'], 'creative', null, true);

-- Insert Achievements & Milestones
insert into public.achievements (year, title, description, category, icon, sort_order)
values
('2026', 'SmartBiz Hackathon — 3rd Prize', 'Secured 3rd place with an innovative business-tech solution.', 'hackathon', '🏆', 1),
('2026', 'Regional AI Fullstack Innovation Summit', 'Participated in a high-impact AI + fullstack engineering summit, showcasing cutting-edge solutions.', 'event', '🚀', 2),
('2026', 'Dawn to Dust Buildathon', 'Competed in an intense buildathon -- coding from dawn to dust to ship a working product.', 'hackathon', '⚡', 3),
('2026', 'Cisco — Introduction to Data Science', 'Completed Cisco''s certified course covering data science fundamentals and analytics.', 'certification', '📜', 4),
('2026', 'Security Programming: Python Scripting', 'Skillsoft certified in Python scripting for security applications and automation.', 'certification', '🔐', 5),
('2025', 'IEEE Membership', 'Became an active IEEE member, joining a global community of technology professionals.', 'milestone', '🎓', 6),
('2024', 'Started B.E. Computer Science @ ACET', 'Began the journey in Computer Science and Engineering at Akshaya College of Engineering and Technology, Coimbatore.', 'milestone', '🎯', 7);
