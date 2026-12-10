# Automatic social posting (Facebook Page + Instagram)

Every day at 23:00 Japan time a GitHub Action runs `scripts/social-post.js`. It posts the entry in
`src/data/social-links.js` whose `date` is today to every account in the `SOCIAL_ACCOUNTS` secret, then records it
in `social-posted.json` so nothing posts twice. To publish a new post: add one line to `social-links.js`
(date, title, path, image, optional `blurb` and `hashtags`) and push. Nothing else.

## One-time setup

1. https://developers.facebook.com → My Apps → Create app (type: Business). Add products
   "Facebook Login for Business" and "Instagram Graph API". Keep the app in Development mode:
   it can post to Pages you administer.
2. In Graph API Explorer pick the app, then generate a User token with permissions:
   `pages_show_list, pages_read_engagement, pages_manage_posts, instagram_basic, instagram_content_publish,
   business_management`. Choose the Pages when asked.
3. Turn it into a long-lived Page token (never expires):
   - long-lived user token: `GET /oauth/access_token?grant_type=fb_exchange_token&client_id=APP_ID&client_secret=APP_SECRET&fb_exchange_token=USER_TOKEN`
   - page tokens: `GET /me/accounts?access_token=LONG_USER_TOKEN` → copy each Page's `id` and `access_token`
   - Instagram id: `GET /PAGE_ID?fields=instagram_business_account&access_token=PAGE_TOKEN`
4. GitHub repo → Settings → Secrets and variables → Actions → New secret `SOCIAL_ACCOUNTS`:
   `[{"name":"ToolKenzon","fbPageId":"PAGE_ID","fbToken":"PAGE_TOKEN","igUserId":"IG_ID"}]`
   For two Pages:
   `[{"name":"ToolKenzon","fbPageId":"1339109932629192","fbToken":"TOOLKENZON_PAGE_TOKEN","igUserId":"17841449628291478"},{"name":"BuildNReview","fbPageId":"1498610306661430","fbToken":"BUILDNREVIEW_PAGE_TOKEN","igUserId":"17841461695597288"}]`
   Each name only receives its own site's posts (BuildNReview queue: `scripts/social-buildnreview.js`). Never paste tokens in chat or commit them.
5. Actions tab → "Daily social post" → Run workflow once to test.

Instagram must be a Business/Creator account linked to the Page. Images must be public URLs (the cards on the site).

## Threads (BuildNReview)

1. developers.facebook.com -> create an app with the "Access the Threads API" use case; add permissions `threads_basic` and `threads_content_publish`.
2. App roles: invite @buildnreview_3d as a Threads Tester, then accept in Threads (Settings -> Account -> Website permissions -> Invites).
3. In the Threads use case settings, use the User Token Generator to create a token for @buildnreview_3d.
4. GitHub repo -> Settings -> Secrets and variables -> Actions -> New secret `THREADS_TOKEN_BUILDNREVIEW` = the token only.
5. The token lasts 60 days: repeat steps 3 and 4 before it expires. Turn off Buffer posts for the same content.
