# Running Cellio Studio

## Available with no service

Deploy the static files or open index.html from the combined preview. Use #workspace/E01 to start a gear experiment. Add any catalogue item, edit the steps and record a blocked test. The next step reacts to the checklist and last result. These are rules, with no model, hardware connection, automatic diagnostics or remote control. Use the support link inside the workspace to prefill the issue. Only sending an email in your own mail client contacts Cellio. Email does not automatically create a chat or a calendar booking.

Current projects, including edits made while signed in, stay in the current browser until deleted. The local shelf is shared by users of that browser profile. Use separate OS/browser profiles on shared computers. Export a text copy before clearing site data. Guest discussion drafts are local. Project favourites, local briefs and the quote list remain independent of cloud saves.

## Optional hosted service

1. Set up a fresh Supabase project. Run supabase-setup.sql once as the administrator in its SQL editor. The script uses new tables, restricted grants and row-level security. Keep the SQL and this guide outside the public directory if preferred. Never place admin keys in this project.
2. Enable email sign-up and email verification. Configure the HTTPS Studio origin and your own transactional email provider, sender and rate limits. Edit BOTH the confirm-signup and magic-link email templates to display the one-time code using {{ .Token }}. This UI accepts a 6–10 digit code. Verify delivery in staging.
3. In settings.js set STUDIO.url to the project URL and STUDIO.publishableKey to its **publishable** key. Never use a secret or service role key. When configured, the site loads the Supabase v2 browser SDK from jsDelivr. For production, pin a reviewed SDK release or self-host it. Require HTTPS.
4. Register a team member. Check their email identity in Auth Users and assign only that verified UUID using the commented SQL statement. Never use an email address from a customer request as proof of staff status. Staff can open #inbox, read and reply to customer support conversations and moderate community posts. Staff cannot read other users' cloud builds through this app. Remove the membership row to revoke the role.
5. On separate browser profiles test two customer accounts and one staff member. Test email code delivery, session expiry and logout. Save a private copy as A. Check B and the staff member cannot see it. Test the same build in A's second browser. Loading a copy creates a separate local fork. Saving the original again overwrites its remote snapshot. Test support as A, check B cannot see it and reply from the team inbox. Verify the signed-in discussion feed, one-level replies and removal. Test as a guest again. Never enable production until these checks pass.
6. The interface polls open threads every five seconds and does not send staff alerts. Keep #inbox open during appointments. The inbox lists builders from the most recent 500 messages, chat shows 100 messages and each topic loads the most recent 200 posts and replies. There is no older-history paging. Add notifications, spam protection, monitoring and pagination before scaling. Appointments, quotes, escalations and ongoing support are handled manually.

## Before inviting customers

Publish a privacy and retention policy covering local data, email, account and hosting providers, removal requests, backups and the community. Member posts expose a pseudonymous account ID to other members. Removing a question removes its replies. Private support is shared with assigned staff. Establish moderation, abuse reporting and restricted access for school settings before enrolling students. Test deletion and backup recovery. To turn off online access, clear both public settings and disable the hosted service separately if required. Clearing settings does not delete hosted data or revoke existing tokens.

References — https://supabase.com/docs/guides/auth/auth-email-passwordless and https://supabase.com/docs/guides/database/postgres/row-level-security
