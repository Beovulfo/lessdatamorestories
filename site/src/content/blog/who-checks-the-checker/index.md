---
title: "Who checks the checker?"
description: "I don't read every line an AI agent writes. I check the outcome: say what done looks like, watch it go from red to green, and look for the proof."
pubDate: 2027-01-26
categories: ["Data science"]
tags: ["ai", "agents", "quality", "review"]
cover: ./cover.png
coverAlt: "A magnifying glass looking at another magnifying glass"
draft: false
---

When AI writes your code or your analysis, it's tempting to ask the same AI to check it. That's like asking a student to grade their own exam. They'll be very kind.

So who checks the checker? In my case: the outcome.

### Red first, then green

I don't review AI work line by line anymore. I review the result. This is how I work with my agents today:

1. **I say what "done" looks like, before anything starts.** Not "build a feature", but the outcome I expect at the end.
2. **The harness proves it fails first.** It runs the expected outcome in a setup that can reproduce it. At the start, it's **red**. Good: now we know the check actually checks something.
3. **The agent works until it's green.** Not until it *thinks* it's done. Until the check passes.
4. **In the pull request, I look for the proof.** I don't read every line. I look for the evidence that it went from red to green.

![Diagram: state the outcome, the check starts red, the agent works, the check turns green, and the pull request shows the proof.](./diagram.png)
*Figure 1. The checker is not the agent. It's the outcome you wrote down before it started.*

### It works for analysis too

You don't need a code harness to do this. Before asking AI to analyse anything, write down one check you can verify:

> Before you start: the total number of buses must be close to the official ~2,215. If your result is not, stop and tell me why.

Remember [the 3,856 ghost buses](/blog/dont-count-on-it/)? With that one line, the AI would have been red from the start.

### So what?

Next time you hand a task to AI, start with one sentence: *"This is done when…"*. Make sure it fails before, and passes after.

Who checks the checker? The one sentence you wrote before it started. 🔍
