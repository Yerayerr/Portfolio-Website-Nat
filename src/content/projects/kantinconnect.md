---
title: KantinConnect
summary: One system for a campus canteen, connecting the students who order, the tenants who cook, and the admins who run it.
date: 2025-01-01
category: Systems analysis
role: Business analysis and UX design
tools:
  - Requirements analysis
  - Use case diagrams
  - ERD
  - Sequence diagrams
  - Prototyping
outcome: Three connected prototypes (customer, tenant, admin) built on a single data model, designed from the requirements up.
cover: /uploads/projects/kantinconnect/1.png
coverPosition: 78% center
link: https://drive.google.com/drive/folders/1Fnygj0USYDA6TBT2ZFXe5fRT5-tWkixe?usp=drive_link
linkLabel: Open project files
brains:
  - analyst
  - designer
featured: false
draft: false
---

## The problem

The canteen at BINUS @Bekasi had no real order management. Students queued for every order, tenants had little visibility into what they were selling, and administrators had no single place to see how the canteen was doing.

Instead of designing yet another food ordering app, I treated the canteen as a system with three kinds of users who all depend on the same data.

## Modelling the system first

Before drawing a single screen, I worked through the business analysis:

- **Requirements** for each role: customers, tenants, and canteen administrators.
- **Use case diagrams** to define what each role can do.
- **An entity relationship diagram (ERD)** so every app reads from and writes to one shared data structure.
- **Sequence diagrams** for the key flows, such as adding a product, placing an order, and generating a report.

![Use case diagrams, ERD, and sequence diagrams for the customer, tenant, and admin roles](/uploads/projects/kantinconnect/2.png)

## Talking to the people who use it

I ran user interviews to understand where time is lost today, and used what I heard to prioritise features for each role.

![Interviewing a student about the canteen experience](/uploads/projects/kantinconnect/3.png)

## Three apps, one source of truth

- **Customers** browse menus and order ahead, so they spend less time waiting in line.
- **Tenants** manage products, track incoming orders, and see sales reports that help them decide what to stock.
- **Administrators** manage tenants and monitor how the whole canteen is performing.

Because all three share one data model, an order placed by a student shows up for the tenant immediately and feeds the admin's reports without anyone re-entering it.

![Prototypes of the customer, tenant, and admin apps, with sales charts on the tenant and admin dashboards](/uploads/projects/kantinconnect/4.png)

## What it taught me

Good interfaces sit on top of good structure. Getting the ERD and flows right first made the screens simpler to design, and turned day-to-day transactions into data the canteen could actually use.
