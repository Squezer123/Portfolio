CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug_pl VARCHAR(160) NOT NULL UNIQUE,
  slug_en VARCHAR(160) NOT NULL UNIQUE,
  title_pl VARCHAR(200) NOT NULL,
  title_en VARCHAR(200) NOT NULL,
  excerpt_pl VARCHAR(500) NOT NULL DEFAULT '',
  excerpt_en VARCHAR(500) NOT NULL DEFAULT '',
  content_pl TEXT NOT NULL,
  content_en TEXT NOT NULL,
  cover_image TEXT NOT NULL DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS blog_posts_published_created_idx
  ON blog_posts (published, created_at DESC);
