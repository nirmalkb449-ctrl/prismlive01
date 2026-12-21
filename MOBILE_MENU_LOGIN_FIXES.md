# PrismLive mobile and navigation fixes

This update fixes the mobile navigation controller and several route links while preserving the existing pages, content, branding and Flask backend.

## Changes made

- Added one shared `static/js/mobile-navigation.js` controller for the hamburger menu. It supports open/close, outside-click close, Escape close, and `aria-expanded` state.
- Updated the shared responsive CSS so the mobile menu is a vertically scrollable dropdown rather than a squeezed horizontal row.
- Corrected the home-page menu links and added Explore, Subscription and Live Chat links where relevant.
- Fixed the home-page profile image reference so it uses the signed-in user's session profile image instead of the super-admin object's image/username fields.
- Fixed the profile dropdown's initial hidden state and profile navigation.
- Mapped legacy profile, profile-edit, subscription and admin-subscription HTML URLs to their authenticated Flask endpoints. This prevents those legacy links from bypassing the normal route handlers.
- Updated the profile edit link to use the authenticated Flask endpoint.

## Run locally

1. Extract the ZIP.
2. Open the extracted `PrismLive_mobile_ready` folder in VS Code.
3. Create and activate a virtual environment:

   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Configure the environment variables described in `README.md` / Render settings. At minimum, use a strong `SECRET_KEY`. Google login, email reset, AI chat and UPI payment require their respective provider credentials/configuration.
6. Run:

   ```bash
   python app.py
   ```

7. Open the local URL shown in the terminal. Test login, registration, profile, profile edit, subscription, chat and admin using valid accounts and configured services.

## Mobile test

In Chrome, press `Ctrl+Shift+M` and test widths around 320, 375, 390, 430 and 768 pixels. Check that the hamburger opens, links navigate, the dropdown scrolls, and the menu closes after choosing a link or pressing Escape.

## Important configuration note

A ZIP update cannot supply your private Google OAuth, email SMTP, AI API, UPI or production database credentials. These must be configured locally in `.env` (kept out of Git) and in the Render Environment dashboard. Features that depend on missing credentials cannot complete their external service actions until configured.
