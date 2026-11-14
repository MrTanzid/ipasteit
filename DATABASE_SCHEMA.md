# PasteBin — Database Schema

## 1. Profiles (`profiles`)
Extends `auth.users` for registered developers.
- `id`: UUID (Primary Key, references `auth.users(id)` ON DELETE CASCADE)
- `display_name`: TEXT
- `avatar_url`: TEXT
- `role`: TEXT DEFAULT 'user' CHECK (`role` IN ('user', 'admin'))
- `status`: TEXT DEFAULT 'active' CHECK (`status` IN ('active', 'suspended'))
- `created_at`: TIMESTAMPTZ DEFAULT NOW()
- `updated_at`: TIMESTAMPTZ DEFAULT NOW()

## 2. Pastes (`pastes`)
The core snippet entity.
- `id`: UUID (Primary Key, DEFAULT gen_random_uuid())
- `slug`: TEXT UNIQUE NOT NULL (Index)
- `user_id`: UUID (Nullable, references `profiles(id)` ON DELETE SET NULL)
- `title`: VARCHAR(100)
- `content`: TEXT NOT NULL
- `syntax`: VARCHAR(50) NOT NULL DEFAULT 'plaintext'
- `visibility`: VARCHAR(20) NOT NULL DEFAULT 'unlisted' CHECK (`visibility` IN ('public', 'unlisted', 'private'))
- `is_discoverable`: BOOLEAN DEFAULT FALSE
- `password_hash`: TEXT (Nullable, Argon2id/SHA-256 hash)
- `expires_at`: TIMESTAMPTZ (Nullable)
- `burn_after_reading`: BOOLEAN DEFAULT FALSE
- `consumed_at`: TIMESTAMPTZ (Nullable)
- `allow_duplicate`: BOOLEAN DEFAULT TRUE
- `deletion_token_hash`: TEXT (Nullable, SHA-256 hash of anonymous management token)
- `view_count`: BIGINT DEFAULT 0
- `status`: VARCHAR(20) DEFAULT 'active' CHECK (`status` IN ('active', 'consumed', 'expired', 'quarantined', 'deleted'))
- `created_at`: TIMESTAMPTZ DEFAULT NOW()
- `updated_at`: TIMESTAMPTZ DEFAULT NOW()

Indexes:
- `idx_pastes_slug` (UNIQUE on `slug`)
- `idx_pastes_public_discoverable` on (`visibility`, `is_discoverable`, `status`, `created_at` DESC)
- `idx_pastes_user_id` on (`user_id`, `created_at` DESC)
- `idx_pastes_expires_at` on (`expires_at`, `status`) WHERE status = 'active'

## 3. Paste Views (`paste_views`)
Aggregated view telemetry.
- `id`: UUID (Primary Key)
- `paste_id`: UUID (references `pastes(id)` ON DELETE CASCADE)
- `viewed_at`: TIMESTAMPTZ DEFAULT NOW()

## 4. Paste Reports (`paste_reports`)
Abuse reports submitted by users or automated scanners.
- `id`: UUID (Primary Key)
- `paste_id`: UUID (Nullable, references `pastes(id)` ON DELETE SET NULL)
- `target_slug`: TEXT NOT NULL
- `reporter_email`: TEXT (Nullable)
- `reason`: VARCHAR(50) NOT NULL
- `details`: TEXT
- `status`: VARCHAR(20) DEFAULT 'pending' CHECK (`status` IN ('pending', 'investigating', 'resolved', 'dismissed'))
- `reviewed_by`: UUID (Nullable, references `profiles(id)`)
- `reviewed_at`: TIMESTAMPTZ (Nullable)
- `created_at`: TIMESTAMPTZ DEFAULT NOW()

## 5. Admin Audit Logs (`admin_audit_logs`)
Append-only log for administrator actions.
- `id`: UUID (Primary Key)
- `admin_user_id`: UUID NOT NULL (references `profiles(id)`)
- `action`: VARCHAR(100) NOT NULL
- `target_type`: VARCHAR(50) NOT NULL
- `target_id`: TEXT NOT NULL
- `metadata`: JSONB DEFAULT '{}'
- `created_at`: TIMESTAMPTZ DEFAULT NOW()

## 6. Row Level Security (RLS)
- `pastes`: Public SELECT allowed ONLY when `visibility = 'public' OR visibility = 'unlisted'` AND `status = 'active'`. Private pastes accessible only by `auth.uid() = user_id`.
- `admin_audit_logs`: SELECT and INSERT restricted to users with `role = 'admin'`.
