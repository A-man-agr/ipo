# IPO Pulse

An interactive IPO dashboard inspired by Chittorgarh's IPO tracker, built with vanilla HTML, CSS, and JavaScript using fictitious sample data.

**Live Demo:** https://ipo-cyan.vercel.app

## Features

- **Homepage (`#/`)** — Market overview KPIs, live-subscription cards for open IPOs, upcoming watchlist, top GMP movers, and recently listed summary.
- **Upcoming IPOs (`#/upcoming`)** — Scheduled IPOs with open/close dates, tentative listing dates, price bands, lot sizes, and estimated GMP.
- **Current / Open IPOs (`#/open`)** — Active issues with category-wise QIB, NII, and Retail subscription progress bars.
- **Closed IPOs (`#/closed`)** — Issues awaiting allotment/listing with final subscription figures and dates.
- **Recently Listed IPOs (`#/listed`)** — Newly listed companies with issue price, listing price, listing gain/loss, and current market price (CMP).
- **IPO Details Page (`#/ipo/<id>`)** — Individual company view with key specs, important dates timeline, company overview, objects of the issue, 3-year financials, GMP trend chart, and interactive lot-size calculator.
- **IPO GMP Tracker (`#/gmp`)** — Dummy Grey Market Premium tracker with sparklines, estimated listing price, profit per lot, and expandable daily GMP history.
- **Search & Filters (`#/screener`)** — Global and section-level search by company name plus filters for status (`Open`, `Upcoming`, `Closed`, `Listed`), segment (`Mainboard`, `SME`), and sector.
- **Listing Performance (`#/performance`)** — Issue price vs. listing price comparison bars and listing gain/loss scorecard.

## Project Files

- `index.html` — App shell and navigation
- `styles.css` — Responsive styles with light/dark theme support
- `data.js` — Fictitious IPO dataset and formatting helpers
- `app.js` — Hash router, views, charts, and filters
- `ipo_data.xls`, `ipo_data.csv`, `ipo_gmp_history.csv`, `ipo_financials.csv` — Exported spreadsheet copies of the sample data

## Run Locally

Open `index.html` directly in any browser, or serve the folder with a local static server.

> **Disclaimer:** All company names, dates, GMPs, subscription figures, and listing prices are fictitious sample data for demonstration purposes.
