---
title: "Declutter in one prompt"
description: "The Viz Diet in a single reusable prompt, tested on real Madrid bus data: give AI any chart and its one message, and get back a cleaner chart with a title that says so what."
pubDate: 2027-01-19
categories: ["Visualization"]
tags: ["ai", "visualization", "decluttering"]
cover: ./cover.png
coverAlt: "A blue broom sweeping clutter away from a clean bar chart: 3D text, long decimals and a Series 1, 2, 3 legend"
draft: false
---

In [The Viz Diet](/blog/the-viz-diet/) I asked you to put your charts on a diet: fewer colours, honest axes, no pies for dessert. Good advice. But diets are hard. So here is the shortcut: one prompt that does the diet for you.

### A real one, from my datathon workshop

For the IE Sustainability Datathon, students worked with EMT Madrid's public fleet data. The default chart everyone gets first: the whole fleet by fuel, year by year, every number on it. Accurate. And it says nothing.

The message hiding in it: between 2020 and 2025, Madrid added about **76 zero-emission buses a year**. To have the whole fleet zero-emission by 2030, it needs about **350 a year**. That's 4.6 times faster.

![Before: a stacked bar chart of EMT's fleet by fuel type, 2020 to 2025, in four bright colours with a legend, gridlines and every value labelled. After: one line of zero-emission buses growing from 81 to 462, then two paths to 2030: today's pace reaching about 840, and the needed path reaching all 2,210, in blue. Title: Madrid must go 4.6x faster to go zero-emission by 2030.](./before-after.png)
*Figure 1. Same data. Left: the default. Right: after the prompt. Source: EMT Madrid open data.*

### The prompt

> Here is my chart (code or image) and the data behind it. **The one message is: [one sentence].** Declutter it. Remove anything that doesn't support that message: gridlines, borders, legend, extra colours, extra labels. If a different chart type tells the message better, switch to it. Use grey for everything and **one** highlight colour for what matters. Label the data directly. Write a title that states the takeaway, not the topic. **Don't change any number.** Then list what you removed and why.

For the chart above, the one message was: *"Madrid adds about 76 zero-emission buses a year and needs about 350 to be fully zero-emission by 2030."* Try it yourself with the [public fleet data](https://datos.madrid.es/dataset/300241-0-emt-flota-autobuses). Your chart won't look exactly like mine, but it should land on the same story.

### Three rules that make it work

1. **Give it the message first.** Without one sentence of "so what", AI declutters at random. With it, it knows what to keep, and even which chart to draw.
2. **Ask what it removed.** That's how you learn the diet yourself, instead of outsourcing it forever.
3. **Check the numbers survived.** I counted distinct buses on 31 December each year: 81 zero-emission in 2020, 462 in 2025. Recount before you trust any chart, mine included.

### So what?

Take the ugliest chart in your next deck. Write its message in one sentence. One prompt, two minutes.

Less clutter, more story. 🧹
