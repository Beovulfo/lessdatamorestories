---
title: "Who checks the checker?"
description: "Let AI review your analysis, but make the reviewer stronger than the builder. A short review prompt you can copy."
pubDate: 2027-01-26
categories: ["Data science"]
tags: ["ai", "agents", "quality", "review"]
cover: ./cover.png
coverAlt: "A magnifying glass looking at another magnifying glass"
draft: true
---

> **[TONI: your story here.]** How do you review AI work today, and what does herd-sdlc do that you can share? One real moment where a review caught something (no internal names).

When AI writes your analysis, it's tempting to ask the same AI to check it. That's like asking a student to grade their own exam. They'll be very kind.

### Make the reviewer stronger than the builder

Three rules I follow:

1. **A different, stronger reviewer.** Use a more capable model, or at least a fresh conversation that never saw how the work was built.
2. **Give it the goal, not the story.** Share what the work must achieve and the data, not your reasoning. Otherwise it just agrees with you.
3. **A clear "done" gate.** The work is done when the reviewer finds nothing important. Not when you're tired.

![Diagram: the builder makes the work, a stronger reviewer checks it against the goal, and only then does it pass the done gate.](./diagram.png)
*Figure 1. Builder, reviewer one level up, done.*

### The prompt

> You are a sceptical senior reviewer. Here is the goal: [goal]. Here is the work: [paste]. Do not fix anything. List the five most important problems, starting with the one most likely to make the conclusion wrong. For each, say how you would check it.

### So what?

Next time AI builds something for you, don't ask it "is this right?". Open a new chat, give it the goal and the prompt above, and let it hunt.

Who checks the checker? Someone who didn't build it. 🔍
