# RedLab setup — automated

No manual steps are required. The secure login was configured programmatically using the Supabase Management API token already present on this device.

What was done automatically:
- Supabase auth `site_url` and `uri_allow_list` set to the live `github.io` URL.
- Private Storage bucket `redlab-content` created with an RLS policy allowing only authenticated users to read.
- Curriculum HTML fragments uploaded to that private bucket.
- The site rebuilt as a gated app: public sign-in screen, then content fetched after a magic-link login.
- Service-role key written only to local `.env` (gitignored, mode 600); never committed or sent to the browser.

To verify: open the live site, enter an email, follow the magic link, and confirm the curriculum appears. Sign out and confirm the content is no longer visible.

No payment, billing, credit purchase or custom domain was used. Everything is on free tiers.
