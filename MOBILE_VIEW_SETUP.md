# PrismLive – Mobile Responsive Update

This package keeps the existing Flask application, templates, routes, database file, and visual theme.
It adds/loads `static/css/mobile-responsive.css` across the HTML pages and adds phone-sized layout
rules for navigation, hero sections, forms, profile/subscription cards, and chat layouts.

## Run locally
1. Install Python requirements: `pip install -r requirements.txt`
2. Configure environment variables in your own `.env` file (do not commit secrets).
3. Run `python app.py` (or use the existing `run_local.bat`).
4. Open the local URL shown in the terminal.

## Check phone layout
- In Chrome press F12, then Ctrl+Shift+M (device toolbar).
- Test widths such as 375px, 390px, and 430px.
- Check every page, menu, login/register forms, profile, subscription and chat.
- Also test on a real phone using the deployed HTTPS URL.

## Deploy
Commit and push the changed files to GitHub. Render will redeploy if the repository is connected.
Do not upload `.env`, `email.env`, database credentials, or API keys. Add required secrets in
Render Dashboard → your service → Environment.

## Notes
- Existing Flask routes and backend logic were not intentionally changed.
- The original archive contained `.env` and `email.env`; these were excluded from this shareable
  archive to avoid distributing secrets. Create/configure them locally as needed.
- Responsive CSS is a general compatibility layer; verify page-specific layouts on actual devices.
