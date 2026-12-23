# Setup

## Bunny
1. In your Stream video library, upload the videos.
2. On the library's Security page, turn on **Embed view token authentication** and copy that key (not the library API key).

## Supabase (logins and lesson list)
1. Create a project at supabase.com. In SQL Editor, run setup.sql.
2. Authentication settings: **turn off new user sign-ups**. Then add each student under Users.
3. Edge Functions: create a function named `play`, paste in play-function.ts and deploy. Turn off its "Verify JWT" setting (the code checks the login itself).
4. Edge Function secrets: add BUNNY_LIBRARY_ID and BUNNY_TOKEN_KEY. The token key goes only here, never in index.html or GitHub.
5. Table Editor > lessons: add a row per video. In the `file` column put the Bunny **video ID**.
6. Copy the Project URL and anon (publishable) key into index.html.

## Publish
Upload index.html to GitHub and turn on Pages.

A logged-in student can still screen-record, and a signed link works for anyone who has it until it expires (2 hours).
