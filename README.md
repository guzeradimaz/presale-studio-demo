# PRESALE STUDIO: proposal and demos

A commercial proposal with two live demos, made for a car detailing studio in Zhdanovichi, near Minsk. The site's demos are concepts. They were made without the studio's involvement.

Live: https://guzerchuk.site/demo/presale/

| Path | What it is |
| --- | --- |
| `public/index.html` | Commercial proposal (КП): the problem, the offer, embedded demos, packages and price, timeline |
| `public/site/` | Demo website: price list by car class, online booking, before/after slider, photo-report preview |
| `public/insta/` | Instagram Direct automation emulator: 24/7 auto-replies, booking in DM, story and comment replies, lead list (brand data in `insta/brand.js`) |
| `public/bot/` | Telegram bot emulator: booking, car status, before/after photo report with checklist, remarks fixed before handover, daylight handover slots, review routing, master view |
| `public/tokens.css` | Shared design tokens (dark theme, amber accent, Unbounded + Manrope) |
| `public/img/` | Stock photos from Wikimedia Commons; see `img/CREDITS.txt` for licenses |

Everything is static HTML/CSS/JS with no build step. To run it locally:

```bash
cd public && python3 -m http.server 8080
```

Deploy with `./deploy.sh` (rsync to the VPS behind guzerchuk.site).

Author: Dmitry Guzerchuk, [guzerchuk.site](https://guzerchuk.site), [@guzerchuk](https://t.me/guzerchuk)
