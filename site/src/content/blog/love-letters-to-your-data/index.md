---
title: "Love letters to your data"
description: "Valentine's week: your columns deserve better names. How to use AI to write column names and a data dictionary that people actually understand."
pubDate: 2027-02-09
categories: ["Data storytelling"]
tags: ["valentine", "ai", "data quality", "naming"]
cover: ./cover.png
coverAlt: "A love letter sealed with a blue heart"
draft: false
---

It's Valentine's week, Charlie Brown. So let's talk about love. Not for your partner (sorry). For your data.

A while ago I wrote [No name, no game](/blog/no-name-no-game/): if people can't read your names, they won't play. Most datasets are not love letters. They are ransom notes.

### A real example

This is the public fleet file of EMT, Madrid's bus company, the same one behind [the 3,856 ghost buses](/blog/dont-count-on-it/):

![Before and after table of column names: cryptic names like dateEnd, trade, typeCapacity and fuelType next to clear names like in service until, manufacturer, size code and fuel type, with notes such as 9999-12-31 means still in service.](./columns.png)
*Figure 1. Same columns, written with love. Left: the real file. Right: what a reader needs.*

`dateEnd = 9999-12-31` means the bus is still running. `trade` is the manufacturer. `EL` is electric. And `typeCapacity = 01`? I have no idea. Neither will your reader.

### Let AI write the first draft

AI is surprisingly good at this boring, loving job:

> Here are the column names and 10 sample rows: [paste]. For each column, suggest a clear name, a one-line description and the meaning of each code. **If you are not sure what something means, say "unknown" and don't guess.**

That last line matters. AI will happily invent a meaning for `01`. Then check with whoever owns the data, and fill the gaps.

### So what?

Pick the table you use most. Give it one evening this week. Clear names, a one-line description per column, and every code explained.

Roses are red, `EL` is electric, write a data dictionary, your readers will love it. 💌
