# Silicon Circle

Silicon Circle is a community platform for teen creators to share projects, find collaborators, join events, and learn alongside one another.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase setup

Set these environment variables for a Supabase-backed community:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Run `migration.sql` in the Supabase SQL editor to provision the core project, post, hackathon, and collaboration tables. Run `add_columns.sql` for the message extensions. Existing Supabase projects should also run `add_project_thumbnail.sql` to add project thumbnails, build materials, and project collaboration sign-ups.

The project gallery and hackathon seed data provide a usable demo before Supabase is configured.

## Scripts

- `npm run dev` - start the local server
- `npm run build` - create an optimized production build
- `npm run start` - serve the production build
- `npm run lint` - run ESLint
