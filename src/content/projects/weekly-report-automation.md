---
title: Weekly report automation
summary: A small web app that turns my Notion task tracker into the weekly report deck, with dates, sections and status filled in automatically.
date: 2026-10-01
category: Automation
role: Analyst, sole builder
tools:
  - Notion API
  - JavaScript
  - PptxGenJS
  - Vercel
outcome: The Monday report deck builds itself from Notion in seconds, ready to present in the browser or download as PowerPoint.
cover: /uploads/projects/weekly-report/02-slide-cover.webp
coverPosition: 100% center
link: https://weekly-report-sepia-one.vercel.app/
linkLabel: Open the app
linkNote: The app is password-protected because it reads my real Notion tracker. The video and screenshots use made-up sample tasks.
video: /uploads/projects/weekly-report/weekly-report-tour.mp4
videoPoster: /uploads/projects/weekly-report/weekly-report-tour-poster.webp
videoCaption: Paging through the deck, editing a task, adding new work and seeing the slides update. Sample tasks only.
gallery:
  - src: /uploads/projects/weekly-report/01-overview.webp
    caption: The deck preview on top, the two-week editor underneath.
    wide: true
  - src: /uploads/projects/weekly-report/02-slide-cover.webp
    caption: The cover dates itself to the current month.
  - src: /uploads/projects/weekly-report/03-slide-report.webp
    caption: Last week and this week's plan, grouped by scope, with a status pill on each task.
  - src: /uploads/projects/weekly-report/05-editor.webp
    caption: Tasks come straight from Notion. Click one to adjust it for the report.
  - src: /uploads/projects/weekly-report/06-edit-dialog.webp
    caption: Edits change the report only. Notion stays as it is.
brains:
  - analyst
featured: false
draft: false
---

## The problem

Every Monday I presented a short report: what I did last week and what I plan to do this week. The work was already tracked in a Notion Weekly Tracker, yet I still rebuilt the slides by hand each week. I copied task names, sorted them into categories, fixed the date range and coloured the statuses. It was small, repetitive work, and easy to get slightly wrong.

## What I built

A web app that reads the Notion tracker and builds the deck by itself.

- **Dates that fill themselves in.** The cover shows the current month, and the panels say "Last week: 7-13 December" and "This week plan: 14-20 December". Everything rolls over automatically on Monday.
- **Tasks sorted the way I present them.** Tasks due last week and this week are pulled from Notion and grouped by their Scope (Meetings, Business Analyst, Business Development, Other), with Meetings always first. Meetings get their weekday added automatically, and anything still in progress carries into this week.
- **Status at a glance.** Each task gets a coloured pill (Done, In progress, On hold, Not started), and the pills can be switched off.
- **Edit without touching Notion.** I can rename a task, change its status, add one-off work or hide something, just for the report. Edits are saved online so they follow me between devices. Notion is only ever read.
- **Nothing gets lost.** An "Other open tasks" tray lists open work that isn't due in either week, so it can be added with one click.
- **Present or export.** The deck plays full-screen in the browser, or downloads as a .pptx file with the same layout.
- **Private by default.** A password protects the app, since it reads my real tracker.

## How I approached it

I kept the slide design the team was already used to and automated everything around it. The slides show the same information as before, and the copying is gone. Notion remains the single source of truth, and the app never writes back to it, so a report edit can't damage the tracker.

## Result

Building the report went from a manual chore to opening a page. The dates and sections are always right, and the time saved goes into the meeting itself.

## What I'd do next

Add a short auto-written summary of the week from the completed tasks, and a history of past reports to compare weeks.
