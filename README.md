# Crystal People (Lite)
Monthly performance check-ins. React + Vite, Tailwind, Recharts, Supabase, Gemini. **All sample data is fictional.**

## Setup
1. Create a Supabase project. In the SQL Editor run `supabase/schema.sql`, then `supabase/seed.sql`.
2. Get a Gemini key at https://aistudio.google.com (confirm the model in `GEMINI_MODEL` is on your free tier).
3. Copy `supabase/functions/.env.example` to `supabase/functions/.env` and fill it in. Then:
       npx supabase login
       npx supabase init                      # only if supabase/config.toml is missing
       npx supabase link --project-ref YOUR_REF
       npx supabase secrets set --env-file supabase/functions/.env
       npx supabase functions deploy api --no-verify-jwt
   (The function checks its own signed session token.)
4. Copy `.env.example` to `.env`, add the project URL and anon/publishable key, then `npm install && npm run dev`.

## GitHub and Vercel
    git init && git add . && git commit -m "Crystal People Lite"
    git branch -M main && git remote add origin YOUR_REPO_URL && git push -u origin main
In Vercel, import the repo (Vite preset), add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, and deploy.

## Demo accounts
manager@crystal.com / manager123, employee@crystal.com / employee123 (mapped to EMP001).

## Security
The browser has no direct table access (RLS deny-all). The Edge Function checks the signed role token and returns only the employee's own rows. The Gemini key stays server-side.

## Submission note: why AI this way
- **Feedback assistant:** helps at the moment feedback is written, and flags scores that contradict the comment. The manager always decides.
- **Insights:** turns three months of reviews into next actions. Strongest, weakest and trend are calculated in code, so the AI cannot get the arithmetic wrong.

**With more time:** Supabase Auth with per-user RLS, saved insights, rate limiting, audit history, tests, pagination.

## Test checklist (run after setup)
Both logins; wrong-role URL redirects; submit, then retry the same month (must offer edit); employee sees EMP001 only; both AI buttons; phone width.

## Limitations
Hardcoded demo login; no login or AI rate limiting; one manager; no add/edit employee screen; manager view loads at most 1,000 reviews; AI sends review text to Google, so use fictional data on the free tier.
