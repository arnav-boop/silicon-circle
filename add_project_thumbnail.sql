ALTER TABLE projects ADD COLUMN IF NOT EXISTS thumbnail_url TEXT DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS bom JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS files JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS build_steps TEXT[] NOT NULL DEFAULT '{}';

CREATE TABLE IF NOT EXISTS project_collaborators (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
);

ALTER TABLE project_collaborators ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on project collaborators" ON project_collaborators;
CREATE POLICY "Allow public read on project collaborators" ON project_collaborators FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow authenticated users to join projects" ON project_collaborators;
CREATE POLICY "Allow authenticated users to join projects" ON project_collaborators FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Allow users to leave projects" ON project_collaborators;
CREATE POLICY "Allow users to leave projects" ON project_collaborators FOR DELETE USING (auth.uid() = user_id);
