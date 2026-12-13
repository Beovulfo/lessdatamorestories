---
title: "Declutter in one prompt"
description: "The Viz Diet in a single reusable prompt: give AI any chart and get back a cleaner one, with a title that says so what."
pubDate: 2027-01-12
categories: ["Visualization"]
tags: ["ai", "visualization", "decluttering"]
cover: ./cover.png
coverAlt: "A broom sweeping away gridlines and labels from a bar chart"
draft: false
---

In [The Viz Diet](/blog/the-viz-diet/) I asked you to put your charts on a diet: fewer colours, honest axes, no pies for dessert. Good advice. But diets are hard. So here is the shortcut: one prompt that does the diet for you.

![Before and after: a cluttered bar chart with a legend, gridlines, rainbow colours and decimals next to a clean chart in grey with one blue bar and a title that states the takeaway.](./before-after.png)
*Figure 1. Same data. Left: the default. Right: after one prompt. Illustrative data.*

### The prompt

> Here is my chart (code or image) and its one message: [one sentence]. Declutter it. Remove anything that doesn't support the message: gridlines, borders, legend, extra decimals, extra colours. Use grey for everything and **one** highlight colour for what matters. Label the data directly. Write a title that states the takeaway, not the topic. Then tell me what you removed and why.

### Three rules that make it work

1. **Give it the message first.** Without one sentence of "so what", AI declutters at random. With it, it knows what to keep.
2. **Ask what it removed.** That's how you learn the diet yourself, instead of outsourcing it forever.
3. **Check the numbers survived.** Decluttering is about removing ink, never data.

### So what?

Take the ugliest chart in your next deck. One prompt, two minutes. Then look at both versions side by side and ask yourself which one your boss will read.

Less clutter, more story. 🧹
