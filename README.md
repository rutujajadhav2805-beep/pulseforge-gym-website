# PulseForge Fitness Studio – Bootstrap 5 + JavaScript website

A complete multi-page gym website. Pure HTML, CSS, Bootstrap 5 and vanilla JavaScript – no build step.

## Run in VS Code (2 minutes)
1. Unzip the folder and open it in VS Code (File → Open Folder).
2. Install the **Live Server** extension (VS Code will suggest it automatically).
3. Right-click `index.html` → **Open with Live Server**.

> Pages load their content from the `data/*.json` files with `fetch()`.
> Browsers block that when you double-click an HTML file (`file://`), so use Live Server
> (or run `python -m http.server` in this folder and open http://localhost:8000).

Bootstrap is bundled in `vendor/`, so everything except the Google Fonts works offline.

## Folder structure
```
pulseforge-gym/
├── index.html  about.html  classes.html  trainers.html
├── pricing.html  booking.html  contact.html  404.html
├── css/style.css            custom theme on top of Bootstrap
├── js/
│   ├── components.js        shared navbar + footer + dark/light toggle
│   ├── data-loader.js       PF helpers: loadJSON, toast, card builders, storage
│   ├── main.js              scroll-reveal, count-up numbers, back-to-top
│   └── home / about / classes / trainers / pricing / booking / contact / calculator .js
├── data/                    site, classes, trainers, plans, testimonials, faq (.json)
├── images/                  favicon, hero, about + classes/ + trainers/ (SVG)
├── vendor/                  Bootstrap 5.3.3 + Bootstrap Icons (local copy)
└── netlify.toml             deploy config (drag the folder onto Netlify)
```

## How to customise
| I want to change…            | Edit                                   |
|------------------------------|----------------------------------------|
| Classes, times, coaches      | `data/classes.json`                    |
| Trainers                     | `data/trainers.json` + `images/trainers/` |
| Prices / plan features       | `data/plans.json`                      |
| Reviews, FAQ, services, stats| `data/testimonials.json`, `faq.json`, `site.json` |
| Colours                      | CSS variables at the top of `css/style.css` (`--pf-lime`, `--pf-orange`) |
| Phone, address, hours        | `js/components.js` (footer) and `contact.html` |
| Nav menu items               | `NAV` array in `js/components.js`      |

Add a new class by copying one object in `classes.json` – the cards, table, filters and booking dropdown update automatically.
