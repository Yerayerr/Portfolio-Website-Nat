---
title: Villaggio leasing dashboard
summary: One place for the leasing team at Summarecon Villaggio Outlets to see occupancy, rent, tenant sales and every lease that needs attention, built from the data we already kept in spreadsheets.
date: 2026-12-01
category: Dashboard
role: Analyst, designer and sole builder
tools:
  - Next.js
  - TypeScript
  - SVG charts
  - Excel data import
  - Vercel
outcome: The weekly occupancy file now turns into a live dashboard with an interactive floor plan, reminders and suggested next actions, in English and Bahasa Indonesia.
cover: /uploads/projects/villaggio/01-dashboard.webp
coverPosition: 30% center
linkNote: The live dashboard holds real tenant data, so it sits behind the team's sign-in and has no public link. Tenant names and figures in the video and screenshots are anonymised and scaled.
video: /uploads/projects/villaggio/villaggio-tour.mp4
videoPoster: /uploads/projects/villaggio/villaggio-tour-poster.webp
videoCaption: A one-minute tour of the dashboard, trends, floor plan, tenants, relief and rent changes. Names and numbers are anonymised.
gallery:
  - src: /uploads/projects/villaggio/01-dashboard.webp
    caption: The dashboard opens on the figures the team checks first, then tenancy mix, the big retail groups and upcoming reminders.
    wide: true
  - src: /uploads/projects/villaggio/02-dashboard-actions.webp
    caption: Lease-expiry reminders, top performers and a short list of recommended actions worked out from this week's data.
  - src: /uploads/projects/villaggio/03-trends.webp
    caption: Trends shows sales history, occupancy over time and tenancy movement by quarter.
  - src: /uploads/projects/villaggio/04-floorplan-lease-end.webp
    caption: The floor plan drawn from the mall flyer, coloured by when each lease ends.
    wide: true
  - src: /uploads/projects/villaggio/05-floorplan-groups.webp
    caption: The same plan coloured by retail group, to see at a glance who holds how much space.
    wide: true
  - src: /uploads/projects/villaggio/06-tenants.webp
    caption: Every tenant in one table, with filters for scheme, theme, area type and group.
  - src: /uploads/projects/villaggio/07-relief.webp
    caption: Rent and service-charge relief, special terms and the documents behind them.
  - src: /uploads/projects/villaggio/08-rent-changes.webp
    caption: Openings, closings, rent increases and renewals coming up.
brains:
  - analyst
featured: true
draft: false
---

> The data in the video and screenshots is anonymised: tenant and group names are replaced with placeholders, and every rupiah, area and percentage figure is scaled. The layout and features are real.

## The problem

The leasing team at Summarecon Villaggio Outlets ran on spreadsheets: an occupancy database, revenue-sharing sales, rent schedules and a file of relief letters. Each one was accurate, but nothing joined them up. To answer a simple question ("which leases end in the next six months, and are those tenants selling well?") someone had to open three files and cross-check them by hand. Seeing the bigger picture took time the week rarely had.

## What I built

A web dashboard that reads the files the team already updates and turns them into one view of the mall.

- **The figures that matter first.** Net lettable area, operational occupancy, monthly rent, average rent and service charge per m², each one clickable through to the detail behind it.
- **Tenancy mix.** Stores by rent scheme (revenue sharing, stepped, flat) and by theme (fashion, food and beverage, leisure, services), plus how much space the large retail groups hold.
- **Reminders that don't get missed.** Upcoming events, lease expiries in the next six months, and stepped-rent dates, in date order.
- **Recommended actions.** The dashboard reads the week's data and suggests what to do next, such as re-letting the largest vacant lots, confirming renewals or billing rent increases. Actions can be saved and ticked off.
- **Trends.** Tenant sales history, booked versus owed revenue, sales per m², occupancy over time and stores opened and closed each quarter.
- **An interactive floor plan.** I redrew the mall flyer as an SVG where each lot's width follows its area in the database. It can be coloured by theme, rent scheme, lease end, retail group or changes since the flyer was printed, zoomed, and clicked for a lot's history.
- **Tenants, relief and rent changes.** A filterable tenant table; relief and special terms with their documents; openings, closings, increases and renewals; and a "what changed" view between weekly uploads.
- **Easy updates.** The team uploads the new weekly file or edits a record directly, and every page refreshes. The interface works in English and Bahasa Indonesia.

## How I approached it

Each card answers one question the team asks about the mall, and each card links through to the table behind it, so every figure can be checked. The floor plan follows the printed mall flyer the team already knows, so the layout feels familiar from the first look.

Keeping it calm mattered as much as adding features. One accent colour, plain labels, and numbers rounded the way people say them ("Rp 2.3 billion", not a 13-digit figure).

## Result

The weekly update becomes an upload instead of an afternoon of cross-checking. Lease expiries and rent steps show up before they're due, and occupancy, sales and space can be read side by side in one place.

## What I'd do next

Add tenant sales forecasting to flag stores at risk before their numbers fall, and send the reminders to the team by email each Monday.
