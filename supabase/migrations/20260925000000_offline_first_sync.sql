ALTER TABLE public.children
  ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ;

ALTER TABLE public.play_history
  ADD COLUMN IF NOT EXISTS behaviors TEXT[] DEFAULT '{}';

CREATE INDEX IF NOT EXISTS children_user_deleted_at_idx
  ON public.children (user_id, deleted_at);

CREATE INDEX IF NOT EXISTS play_history_user_played_at_idx
  ON public.play_history (user_id, played_at);

CREATE OR REPLACE FUNCTION public.keep_deleted_child_tombstone()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'UPDATE' AND OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL THEN
    NEW.deleted_at = OLD.deleted_at;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS children_keep_deleted_tombstone ON public.children;
CREATE TRIGGER children_keep_deleted_tombstone
BEFORE INSERT OR UPDATE ON public.children
FOR EACH ROW
EXECUTE FUNCTION public.keep_deleted_child_tombstone();
