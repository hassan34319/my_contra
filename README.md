# Hassan Iqbal: personal site

Next.js (App Router) site. All text lives in `lib/content.ts`, contact details in `lib/site.ts`.

## Run it
    npm install
    npm run dev

## Before going live
1. In Vercel, add the environment variable `NEXT_PUBLIC_SITE_URL` with your domain, for example `https://www.hassaniqbal.dev`. The sitemap and page addresses use it.
2. Optional: add `NEXT_PUBLIC_POSTHOG_KEY` to record visits and their sources. Without it the site runs with no analytics.

## Tracking links
Share these instead of the bare domain. Each lands on the home page tagged with its source. Edit the list at the top of `next.config.mjs`.

| Link   | Use it for                     |
|--------|--------------------------------|
| `/li`  | LinkedIn profile               |
| `/dm`  | LinkedIn messages              |
| `/p`   | Proposals                      |
| `/sig` | Email signature                |
| `/c`   | Contra profile                 |
| `/t`   | Toptal profile                 |

To land on one portfolio instead of the home page, add its name: `/p/rebuild`, `/dm/ai-agents`, `/t/full-stack`, and so on. Any short link works with any of the three portfolios.

## Pages
- `/` home
- Three portfolios: `/rebuild`, `/ai-agents`, `/full-stack`
- Search pages: `/fix-bolt-app`, `/replit-to-production`, `/lovable-to-production`, `/whatsapp-ai-agent-development`, `/hire-claude-ai-developer`, `/build-ai-coaching-app`, `/ai-image-generation-app-development`, `/technical-co-founder-alternative`, `/mvp-development-for-startups` (text in `lib/focus.ts`)
- `/work/nestlink`, `/work/prsoo`, `/work/procursea`, `/work/syndri`, `/work/chronicler`
- `/work` all work, including smaller projects
- `/writing` and seven articles
- `/contact`
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`

## Images
Covers and screenshots are in `public/work/`. They are the same images used on the Contra project pages.
