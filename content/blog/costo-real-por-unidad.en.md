---
title: "How to calculate real unit cost in an SME plant (without waiting for month-end close)"
description: "What data you need to know unit cost per shift, where to get it without changing your ERP, and which mistakes produce numbers nobody believes."
date: 2026-09-15
status: published
cluster: costos
author: equipo
excerpt: "Month-end unit cost is good for the balance sheet, not for decisions. How to get it per shift from data your plant already produces."
---

Month-end unit cost is fine for the balance sheet, but useless for running the plant: by the time it arrives, the shift that caused it happened three weeks ago. This note explains what data you need to get it per shift, where that data lives in an SME plant, and why most attempts end in a number nobody believes.

> **Sample post.** This post ships with the template to show the format. Vertio is a fictional company. Replace or delete it before publishing a client's site.

## Quick answer

To calculate real unit cost per shift you need three things, and almost every plant already has them:

- **Good units per shift**, from the production log (not from the plan).
- **Effective machine hours and labor hours**, from clock-ins and downtime.
- **Actual raw material consumption**, from warehouse issue slips.

With those three, each shift's unit cost is the cost of material consumed plus effective hours at their rate, divided by good units. The formula is not the hard part: getting all three on the same day, and making them agree, is.

## Why the month-end number doesn't help you operate

Accounting close averages. A shift with four hours of downtime and a shift that ran perfectly end up in the same monthly number, and the difference between them, which is exactly what you could have fixed, disappears.

It also arrives late. If the deviation happened on the first Tuesday, you find out twenty days later, after it repeated fifteen times.

## Where the data comes from

| Data | Where it lives today | Typical problem |
|---|---|---|
| Good units | Supervisor's spreadsheet | Logged at end of shift, from memory |
| Effective hours | Time clock | Doesn't subtract downtime |
| Downtime | Maintenance notebook | No cause, or "misc." |
| Raw material | Warehouse slips | Logged per batch, not per shift |

None of the four is wrong on its own. The problem is they live in different places, under different rules, and nobody crosses them until month-end.

## Three mistakes that produce numbers nobody believes

### 1. Using planned units instead of produced units

The plan says 1,200 units; 1,050 good ones came out, plus 80 scrap. If you divide by 1,200, unit cost comes out 14% lower than reality, and the first supervisor who sees it knows it's wrong.

### 2. Not separating downtime from productive time

An hour of stopped machine costs the same as an hour producing, but produces nothing. Mix them and the shifts with more downtime look more expensive with no explanation.

### 3. Charging raw material per batch

A batch of resin lasts three shifts. Charge it all to the shift that opened it and that shift looks very expensive while the other two look free.

## What changes when the number arrives the next morning

With cost per shift available the next morning, the plant conversation moves from "this month was expensive" to "Tuesday's night shift used 9% more resin per unit, what happened to the mold temperature?". The second question has an answer. The first one doesn't.
