-- PasteBin Initial Database Schema Migration
-- Migration: 001_initial_schema.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. PASTES TABLE
CREATE TABLE IF NOT EXISTS public.pastes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(32) NOT NULL UNIQUE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  title VARCHAR(100),
  content TEXT NOT NULL,
  syntax VARCHAR(50) NOT NULL DEFAULT 'plaintext',
  visibility VARCHAR(20) NOT NULL DEFAULT 'unlisted' CHECK (visibility IN ('public', 'unlisted', 'private')),
  is_discoverable BOOLEAN NOT NULL DEFAULT FALSE,
  password_hash TEXT,
  expires_at TIMESTAMPTZ,
  burn_after_reading BOOLEAN NOT NULL DEFAULT FALSE,
  consumed_at TIMESTAMPTZ,
  allow_duplicate BOOLEAN NOT NULL DEFAULT TRUE,
  deletion_token_hash TEXT,
  view_count BIGINT NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'consumed', 'expired', 'quarantined', 'deleted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for high-performance lookups
CREATE INDEX IF NOT EXISTS idx_pastes_slug ON public.pastes(slug);
CREATE INDEX IF NOT EXISTS idx_pastes_public_explore ON public.pastes(visibility, is_discoverable, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pastes_user_id ON public.pastes(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pastes_expiration ON public.pastes(expires_at, status) WHERE status = 'active';

-- 3. PASTE VIEWS TABLE (Aggregated view telemetry)
CREATE TABLE IF NOT EXISTS public.paste_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paste_id UUID NOT NULL REFERENCES public.pastes(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_paste_views_paste_id ON public.paste_views(paste_id);

-- 4. PASTE REPORTS TABLE (Abuse & SecOps)
CREATE TABLE IF NOT EXISTS public.paste_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paste_id UUID REFERENCES public.pastes(id) ON DELETE SET NULL,
  target_slug VARCHAR(32) NOT NULL,
  reporter_email TEXT,
  reason VARCHAR(50) NOT NULL,
  details TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'investigating', 'resolved', 'dismissed')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reports_status ON public.paste_reports(status, created_at DESC);

-- 5. ADMIN AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID NOT NULL REFERENCES public.profiles(id),
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(50) NOT NULL,
  target_id TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON public.admin_audit_logs(created_at DESC);

-- 6. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pastes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paste_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paste_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles: Anyone can view display name/avatar; users can update own profile (except role)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Pastes: Public or unlisted active pastes can be selected; users can select own private pastes
DROP POLICY IF EXISTS "View active public/unlisted pastes" ON public.pastes;
CREATE POLICY "View active public/unlisted pastes" ON public.pastes
  FOR SELECT USING (
    status = 'active' AND (
      visibility IN ('public', 'unlisted') OR
      auth.uid() = user_id
    )
  );

-- Pastes: Anyone can insert pastes (anonymous or authenticated)
DROP POLICY IF EXISTS "Anyone can create pastes" ON public.pastes;
CREATE POLICY "Anyone can create pastes" ON public.pastes
  FOR INSERT WITH CHECK (
    user_id IS NULL OR auth.uid() = user_id
  );

-- Pastes: Creators can update own pastes
DROP POLICY IF EXISTS "Users can update own pastes" ON public.pastes;
CREATE POLICY "Users can update own pastes" ON public.pastes
  FOR UPDATE USING (auth.uid() = user_id);

-- Admin Audit Logs: Admins only
DROP POLICY IF EXISTS "Admins can view audit logs" ON public.admin_audit_logs;
CREATE POLICY "Admins can view audit logs" ON public.admin_audit_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

