# Sprig — Client Relations CRM

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/sprig-crm-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive standalone frontend recreation of the uploaded 5.37-second screen recording (720 × 1280, 30 fps).

## Run
Extract the ZIP and open `index.html` in a modern browser. No npm install, build command, API key or backend is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## UI captured from the recording
- Brand: **Sprig · Client Relations**
- Workspace: **Fernhill Studio**
- User: **Amara Reyes**
- Left navigation: Dashboard, Deals (17), Notes, Emails (4), Reports, Workflows, Favorites, Companies and Cloud Storage (90%, 1.8 GB of 2 GB used).
- Deals board with List / Kanban / Timeline modes, Filter, Sort, Group · Stage and Add new.
- Kanban stages: Leads, Discovery, Demo and Won. Visible deal cards include Lumio, Brightloom, Kitefn, Marrow & Oak, Velvetine, Glasshouse, Zephyr Bikes, Ridgeline, Kettle & Co, Harbor Headwear, Northpeak and Cobalt Labs.
- Report screen: “Calculated value”, 92 records, Company by domains, segmented by categories; stacked column chart and Insights panel with Data source, Metric, Grouped by, Include empty values, Segmented by, Filter, Save.
- Cloud storage usage, account profile and workspace search/share controls.

## Interactions
- Navigate dashboard, deals, notes, emails, reports, workflows and companies.
- Switch deals between Kanban, List and Timeline.
- Drag and drop cards between stages; add and edit deals.
- Search, filter and sort the deal pipeline.
- Create notes, companies, workflows and email drafts.
- Report filters, save/discard, imports dialog and CSV export.
- Dashboard summary, chart, notification and share dialogs.
- Responsive sidebar and mobile layout.

## Screen-visible source extraction
The recording shows the `src/pages/deals.ts` source snippet. The 16 visible lines of `function playTimeline(delay: number)` are transcribed in `src/pages/deals.ts`. It uses GSAP `fromTo` animations for the timeline element (`tlEl`), `.dtl__bar` elements and `.dtl__today` marker, with durations 0.6s, 0.8s and 0.7s; easing `power3.out` / `power3.inOut`; stagger `{ each: 0.03, amount: 0.7 }`; and delays `delay`, `delay + 0.2`, `delay + 0.3`. The video does not show declarations/imports for `tlEl`, `gsap` or the full Deals page source. Therefore this is the complete readable snippet, not the entire original application source.

## Data / integration
Deal names, values, stages, owners, dates, report counts and chart figures are representative demo data based on the visible recording. The app stores changes only in the current browser session; it does not connect to a real CRM, email service, AI model, cloud storage or external company database. CSV export is generated locally.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
