# Awakened Parenting

Static website for Awakened Parenting, a parenting pathway of The Couples Guide 2 Life, from The Love Royalty Brand Enterprize. Founder: Loyal Jonez. Legal and business name: Alicia L. Wade, sole proprietor, Washington State.

This repository replaces the IONOS WordPress site that was published at a temporary IONOS address. The public pages, blog posts, SEO titles, and descriptions were carried over from the December 23, 2026 backup of that site. The raw backup is not committed here.

Expected GitHub Pages URL after Pages is enabled and `main` is published:

**https://aliciawade.github.io/awakened-parenting/**

No custom domain has been chosen yet. There is no `CNAME` file. The site uses relative paths so it works on the GitHub Pages project URL and later on a custom domain.

## Legal templates — not legal advice

The Privacy Policy, Terms of Use, Disclaimer, and Cookies pages are **templates to review with an attorney**. They are not legal advice. Each legal page also carries this notice.

The old WordPress site did not publish a real privacy policy, terms page, or disclaimer. The waitlist form’s “privacy policy” link pointed at `#`. These pages follow the sister-site template approach.

Replace these clearly marked placeholders before relying on the contact details:

- `[BUSINESS CONTACT EMAIL]`
- `[BUSINESS MAILING ADDRESS]`

The old site did not publish a contact email or mailing address. Do not invent either one.

This site is for parents and adult caregivers. The Privacy Policy includes a COPPA section.

Do not invent testimonials, statistics, credentials, or results. This site currently has no testimonials.

## What is on the site

| Page | Path |
| --- | --- |
| Home, including `#products`, `#pricing`, and `#contact` | `/index.html` |
| Waitlist | `/join/` |
| Shop | `/shop/` |
| Blog | `/blog/` |
| Calm Parent Scripts | `/category/calm-parent-scripts/` |
| Reflections | `/category/reflections/` |
| What to Say When Your Child Is Scared at Bedtime | `/what-to-say-when-your-child-is-scared-at-bedtime/` |
| What to Say After You Yell at Your Child | `/what-to-say-after-you-yell-at-your-child/` |
| Your Calm Anchor | `/your-calm-anchor/` |
| One Script That Actually Worked | `/one-script-that-actually-worked/` |
| The Pause That Changed the Moment | `/the-pause-that-changed-the-moment/` |
| Privacy Policy | `/legal/privacy.html` |
| Terms of Use | `/legal/terms.html` |
| Disclaimer | `/legal/disclaimer.html` |
| Cookies | `/legal/cookies.html` |

## Offers and the config file

Every buy link and both form endpoints live in **one file**: `js/store-config.js`.

The Awakened Parenting Volume I Family Workbook is `$24`. Its buy button opens the live Whop product page:

`https://whop.com/the-witch-ology-and-alchemy-institution/awakened-parenting-volume-i-family-workbook/`

Change only that product’s `url` in `js/store-config.js` if the product address changes.

Membership tiers keep the prices published on the old home page:

- Welcome — The Doorstep: `$49/month · $490/year`
- Member Circle — The Circle: `$99/month · $990/year`
- Inner Circle — The Keeper’s Table: `$199/month · $1,990/year`
- Founder’s Crown: `$5,000/year only`

Those memberships have `stripePaymentLink: null` and `status: "coming-soon"`. The page shows Coming soon and a waitlist link. A buy button appears only when `stripePaymentLink` is a non-empty URL and `status` is `"available"`.

Do not put Stripe secret keys in this repository. This site has no server.

## Forms and the free guide

`forms.waitlistEndpoint` and `forms.contactEndpoint` are `null`. Until an `https` endpoint is set, the site shows a slot and does not display a form that would fail silently.

The free guide Five-Minute Connection Rituals is named on `/join/`. The PDF is not hosted, because the attached file still contains `[link ...]` placeholders. `freeGuide.file` stays `null` until a finished file is ready.

## Cookies and consent

- The site currently sets no non-essential cookies.
- The banner offers Accept and Decline.
- The choice is stored in `localStorage` under `awakened-parenting-consent`.
- Future analytics or third-party embeds must load only after Accept, through `AwakenedParentingConsent.loadIfAccepted()` in `js/consent.js`.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## GitHub Pages deployment

A GitHub Actions workflow is in `.github/workflows/pages.yml`. It publishes the static files when `main` is updated.

**Loyal must enable Pages once** if the API cannot do it (repository admin):

1. Open the repository on GitHub: `aliciawade/awakened-parenting`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. After the workflow on `main` succeeds, the site is at `https://aliciawade.github.io/awakened-parenting/`.

Fallback if you prefer branch publishing instead of Actions: **Settings → Pages → Source → Deploy from a branch → `main` → `/` (root)**. This site is plain HTML, so either source works. Use only one source at a time.

`.nojekyll` is included so GitHub does not run Jekyll on the files.

Do **not** add a `CNAME` file until a custom domain has been chosen.

## Custom domain DNS (later)

No custom domain has been chosen. When one is chosen:

1. Enable Pages first (see above).
2. In **Settings → Pages → Custom domain**, enter the domain and save. Add the domain in GitHub **before** changing DNS, to reduce takeover risk.
3. At the DNS host, remove the old website records that currently serve that domain.
4. Add the records below.
5. After DNS resolves, turn on **Enforce HTTPS**.

DNS changes can take up to 24 hours.

Use the GitHub Pages default host **`aliciawade.github.io`**. Do **not** include the repository name in the DNS target.

### Apex domain

Create these `A` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

Optional IPv6 `AAAA` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `AAAA` | `@` | `2606:50c0:8000::153` |
| `AAAA` | `@` | `2606:50c0:8001::153` |
| `AAAA` | `@` | `2606:50c0:8002::153` |
| `AAAA` | `@` | `2606:50c0:8003::153` |

If the DNS host supports `ALIAS` or `ANAME` at the apex, you may point `@` to `aliciawade.github.io` instead of the `A` records.

### `www` subdomain

| Type | Host | Value |
| --- | --- | --- |
| `CNAME` | `www` | `aliciawade.github.io` |

If the chosen name is itself a subdomain, such as `parenting.example.com`, add one record instead:

| Type | Host | Value |
| --- | --- | --- |
| `CNAME` | `parenting` | `aliciawade.github.io` |

GitHub recommends configuring both the apex and `www` when the custom domain is an apex domain. After both resolve, GitHub can redirect between them.

If Pages publishes **with the GitHub Actions workflow**, GitHub’s current documentation says a `CNAME` file is ignored and is not required. The custom domain must still be set in **Settings → Pages**.

Official reference: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## What this site does not do

- No backend
- No Stripe keys
- No analytics or tracking scripts
- No hosted paid workbook
- No hosted free-guide PDF yet
- No `CNAME` file
- No WooCommerce cart, checkout, or account pages
