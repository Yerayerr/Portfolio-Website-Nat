---
title: Weekly report automation
summary: Replaced a manual, copy-and-paste weekly report with a pipeline that pulls, cleans, and summarizes the data on its own.
date: 2026-10-01
category: Automation
role: Analyst, sole builder
tools:
  - Excel
  - Power Query
outcome: The weekly report now builds itself from source data, leaving time for the part that matters, reading it.
featured: true
draft: false
---

<!--
  Draft write-up. Edit freely (or in Pages CMS): swap in the real tools,
  numbers, and screenshots. Images go in public/uploads and are referenced
  as /uploads/your-image.png
-->

## The problem

Every week the same report was rebuilt by hand: export the data, paste it into a template, fix the formatting, recheck the totals, and send it out. It took hours, and every manual step was a chance for a number to drift.

## What I did

- **Mapped the routine.** Wrote down each step of the existing report, where each number came from, and who read which part.
- **Cleaned the source once, not weekly.** Built a repeatable import that standardizes column names, dates, and categories as the data comes in.
- **Automated the summary.** The headline figures and week-over-week changes now calculate themselves, with checks that flag totals that don't reconcile.
- **Designed for the reader.** Kept the layout readers were used to, and moved the figures they asked about most to the top.

## Result

The report builds from source data in minutes instead of being assembled by hand, and the reconciliation checks catch errors before the report is sent rather than after.

## What I'd do next

Move the output into a live dashboard so readers can filter by property and period without waiting for Monday.
