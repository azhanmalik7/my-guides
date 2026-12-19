# Guide site (all free)

Add guides at `yoursite.pages.dev/admin`. Saving there updates the site in about a minute.

## Host on Cloudflare Pages
1. Create a free Cloudflare account, go to Workers & Pages, create a Pages project and connect this repo.
2. Build command: `npm run build`
3. Build output directory: `_site`
4. Add environment variable `NODE_VERSION` = `20`
5. Deploy. The site opens at `https://PROJECT-NAME.pages.dev`.

## Turn on /admin
1. GitHub: Settings, Developer settings, OAuth Apps, New OAuth App.
   - Homepage URL: `https://PROJECT-NAME.pages.dev`
   - Callback URL: `https://PROJECT-NAME.pages.dev/api/callback`
2. Copy the Client ID and generate a Client secret.
3. Cloudflare Pages project, Settings, Variables and Secrets: add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (secret).
4. Edit `src/admin/config.yml`: set `base_url` to your pages.dev address.
5. Open `/admin` and log in with GitHub.

## Daily use
- New guide: /admin, Guides, New Guide. Each Heading 2 becomes a numbered step. Code blocks get a Copy button.
- Pack, price, links, sponsor, ad ID: /admin, Site settings.

## Forms
- Email signup: paste your MailerLite or Kit form URL in Site settings.
- Client form: paste a Formspree URL, or fill in your contact email.

The repo is public: never store paid files here. Preview locally with `npm install` then `npm start`.
