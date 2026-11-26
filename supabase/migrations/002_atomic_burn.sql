-- Atomic burn-after-reading RPC to eliminate read-then-write race conditions
CREATE OR REPLACE FUNCTION public.consume_burn_paste(p_slug VARCHAR)
RETURNS SETOF public.pastes
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  UPDATE public.pastes
  SET
    status = 'consumed',
    consumed_at = NOW(),
    view_count = view_count + 1,
    updated_at = NOW()
  WHERE slug = p_slug
    AND status = 'active'
    AND burn_after_reading = TRUE
    AND password_hash IS NULL
    AND (expires_at IS NULL OR expires_at > NOW())
  RETURNING *;
END;
$$;
