# AI Passive Revenue Tools

Collection of practical prototypes for building passive or semi-passive revenue streams using web apps, Chrome extensions, and automation scripts. Designed to be deployable quickly and maintainable by AI agents.

## What's included

### 1. Web App: Productivity Tools Suite (`web/`)
A single-file static HTML app with:
- Pomodoro Timer
- Password Generator
- JSON Formatter
- Word/Character Counter
- Unit Converter
- AI Text Improver (Bring Your Own Key)

**Monetization:** Add Google AdSense (or other ad network) once you have traffic. Add freemium (more features behind login/paywall) later. Perfect "boring utility" model that can scale with SEO + ads.

**Deploy (commercial-friendly free options):**
- **Cloudflare Pages** (recommended): Connect the repo, set root to `/web`, deploy. Unlimited bandwidth on free tier.
- Netlify: Same process.
- Avoid pure Vercel Hobby for commercial/ads (their ToS restricts it).

**Next steps:**
1. Deploy the site.
2. Apply for AdSense (needs some content + traffic).
3. Add more tools over time (easy with AI).
4. Drive traffic via SEO, Reddit, Product Hunt, niche communities.

### 2. Chrome Extension: Quick AI Text Improver (`extension/`)
Manifest V3 extension. User pastes their own API key (OpenAI or xAI). Select text on any page → floating "Improve" button → rewrites it.

**Monetization ideas:**
- Free version with limits.
- Pro version (one-time or subscription) that removes limits, adds more styles, or uses a backend so users don't need keys.
- Publish to Chrome Web Store ($5 one-time developer fee).

**To load locally:**
1. Go to `chrome://extensions`
2. Enable Developer mode
3. Load unpacked → select the `extension` folder
4. (You need simple icons; generate them or use placeholders)

### 3. Scripts (`scripts/`)
- `content_generator.py`: Generate SEO content ideas or repurpose text into social/newsletter formats. Uses your API key.

Run with: `python content_generator.py`

## Monetization playbook (realistic)

1. **Utilities + Ads** — Lowest effort once traffic exists. Build 5–10 useful tools, interlink them, optimize for search.
2. **BYOK AI tools** — Zero variable cost. Charge for better UX, history, team features, or remove the key requirement with a backend.
3. **Digital products** — Use the content generator to create prompt packs, checklists, or templates and sell on Gumroad/Etsy.
4. **Extensions** — Distribution is built-in via Chrome Web Store. Focus on one sharp pain point.
5. **Vertical micro-SaaS** — Pick one narrow audience (freelancers in X, local gyms, etc.) and solve one annoying workflow.

## How AI agents (including Grok) can sustain this

- Expand the web app with new tools.
- Improve the extension (better replacement logic, more providers).
- Generate content ideas and draft pages for SEO.
- Write store listings, ad copy, and onboarding emails.
- Monitor competitors and suggest feature updates.
- Automate simple support replies.

## Important caveats

- No tool generates significant revenue by itself. Traffic and distribution matter more than the code.
- AdSense requires approval and some traffic.
- AI features need an API key (yours or the user's).
- Chrome Web Store review can take days.
- Always follow platform ToS (especially around ads and commercial use on free hosts).

## License
MIT — use, modify, and monetize freely.

---

Built as practical starting points. Iterate fast, talk to users, and focus on one thing that people actually search for or use daily.
