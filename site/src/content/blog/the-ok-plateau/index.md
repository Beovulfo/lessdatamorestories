---
title: "The OK plateau"
description: "AI was summarising my meeting notes and I was happy. That was the problem. A short story about getting stuck at “good enough”, twice."
pubDate: 2026-12-17
categories: ["Writing"]
tags: ["ai", "agents", "claude", "productivity"]
cover: ./cover.png
coverAlt: "A blackboard with 0 K written in chalk, underlined, with zero killed written below and a small chalk aeroplane"
draft: false
---

Once upon a time (like, a few months ago), I was very proud of myself. I was leading an initiative across my unit at work, and AI was writing my meeting minutes. Paste the notes, get a clean summary, update the wiki page. Done. Next meeting.

Life was **OK**. And that was exactly the problem.

*(Fun fact: a popular, and probably false, story says "OK" comes from "0 killed" in wartime reports. My version was less dramatic: zero progress.)*

### The OK plateau

Psychologists call it the **OK plateau**: you get good enough at something and stop getting better. Same typing speed for twenty years. Same way of using AI since the first time it impressed you.

Summarising notes with AI is useful. It's also the AI equivalent of using a Ferrari to go to the bakery.

![Every OK was a plateau, every jump started with what if](./plateaus.png)

*Figure 1. Two plateaus, two jumps. Not to scale, but very much to feel.*

### Jump #1: from summaries to an agent

So one day I asked myself a dangerous question: *what if the notes did something on their own?*

I built an agent to act as the **program manager** of the initiative. After every meeting it updates the minutes, creates the tickets for each task and keeps everything in sync. I can schedule it and forget about it (well, almost).

*Funny side note: some colleagues complained my agent was too chatty on Slack. Plot twist: the action points were piling up because not everyone closed them on time, so it kept reminding us. Don't shoot the messenger, even if it's a bot.*

And because I wanted *anyone* to be able to change it, not only developers, I wrote its instructions directly on wiki pages. Transparent, editable. Very proud. Again.

Plateau number two.

### Jump #2: from one agent to a scaffold

The real question wasn't *how do I automate my meetings?* It was *how do I help other people automate theirs?*

So I moved everything into a repository and turned it into a **scaffold**: guidelines and building blocks for anyone to create their own agents, beyond coding. One agent saves me time. A scaffold multiplies it.

### So what?

The OK plateau doesn't feel like a plateau. It feels like success. That's what makes it dangerous.

One more lesson, learned the hard way: the bottleneck isn't the agent, it's **adoption**. The nicest agent in the world won't help if people aren't engaged with the work behind it. Tools don't change habits. People do.

Try this: pick one thing you already do with AI and ask *"what if it went one step further?"* Not ten steps. One. Then do it again next month.

Now if you'll excuse me, my agent just created three tickets for me. I think it's starting to enjoy this more than I do…
