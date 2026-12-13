---
title: "TL;DR: Too long, didn't review"
description: "I got tired of reading pull requests written by agents. So I stopped. Now I say what must be true at the end, and only check the proof."
pubDate: 2026-12-15
categories: ["Data science"]
tags: ["ai", "agents", "quality", "review"]
cover: ./cover.png
coverAlt: "A huge pull request written by an agent, and a reviewer comment where LGTM is crossed out and replaced by TL;DR"
draft: false
---

Confession: I'm tired of reviewing pull requests.

Agents write a lot. Code, descriptions, summaries, summaries of the summaries. I was reading so much text produced by agents that I couldn't keep up. And reading all of it made *me* the slowest part of the team. Turns out my eyes have a token limit too.

So I stopped reading. Well, almost.

### Tell it what must be true, then check the proof

My new deal with my agents is simple:

1. **Before the task, I write the list.** What must be true when it's done. Not how to do it. What I expect to see at the end.
2. **The harness checks the list fails first.** If a check passes before any work, it's not checking anything.
3. **The agent works until every item passes.** Not until it *thinks* it's done.
4. **In the pull request, I only look at the proof.** Is the evidence real? Does it work the way I defined at the start? That's it. No essay reading.

![Diagram: state the outcome, the check starts red, the agent works, the check turns green, and the pull request shows the proof.](./diagram.png)
*Figure 1. I don't review the text. I review the proof.*

The work moved. Less time reading at the end, more time thinking at the start. And thinking at the start is the part I actually enjoy.

The surprise? I trust the result *more*, not less. Before, I was skimming walls of text and hoping. Now the harness proves that what I defined at the start actually happens. And trust is what makes you fast: when you trust the proof, you don't need to read the novel.

I packed this way of working into **Herd**, an open-source plugin for Claude Code and Codex. You write the goal and your success criteria. It's only done when runnable checks prove they pass, and it comes back with code plus the evidence. Try it, break it, tell me: [github.com/Beovulfo/herd-sdlc](https://github.com/Beovulfo/herd-sdlc).

### It works for analysis too

No code harness needed. Before asking AI to analyse anything, write one line it must pass:

> Before you start: the total number of buses must be close to the official ~2,215. If your result is not, stop and tell me why.

I learned this one the hard way: an AI once told me Madrid runs 3,856 buses. The real number is about 2,210. That one line would have stopped it on the spot. (Full story on Thursday.)

### So what?

Next time you hand a task to AI, start with *"This is done when…"* and a short list. Make sure it fails before, and passes after. Then read the proof, not the novel.

TL;DR: write the list first, read the proof last. Your eyes will thank you. 👀
