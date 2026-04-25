# Rep SOP Site — Local Website Outreach

Interactive single-page playbook for sales reps. Walks through the 5-step process: hunt on Google Maps → recon the site → outreach → qualify the budget → book the Zoom.

## Run it locally

No build step. Just open the file:

```bash
open rep-sop-site/index.html
```

Or serve it with any static server:

```bash
cd rep-sop-site && python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy

It's three static files (`index.html`, `styles.css`, `script.js`). Drop the folder on:

- **Vercel** — `vercel deploy` from the folder
- **Netlify** — drag-and-drop the folder
- **GitHub Pages** — push and enable Pages on the directory
- **Any static host** — upload the three files

## Features

- 5 collapsible steps with checkboxes and saved progress (localStorage, per-device)
- Copy-to-clipboard buttons for the outreach script and budget qualifier
- Lead capture inputs on Step 4 (business, owner, contact, budget, notes)
- One-click Calendly link to `https://calendly.com/execute22/marketing-at-scale-discovery-call`
- Mobile responsive, dark UI

## Editing the scripts

Both scripts live as plain text inside `index.html`:

- Outreach script: search `<pre class="script" id="script-text">`
- Budget qualifier: search `<pre class="script" id="qualify-text">`

Edit the text, save, refresh.
