---
title: "The OK plateau"
description: "AI was summarising my meeting notes and I was happy. That was the problem. A short story about getting stuck at “good enough”, twice."
pubDate: 2027-01-07
categories: ["Writing"]
tags: ["ai", "agents", "claude", "productivity"]
cover: ./plateaus.png
coverAlt: "A staircase chart: two flat OK plateaus, each followed by a jump, ending in an orange line labelled anyone builds agents beyond coding"
draft: true
---

Once upon a time (like, a few months ago), I was very proud of myself. I was leading an initiative across my unit at work, and AI was writing my meeting minutes. Paste the notes, get a clean summary, update the wiki page. Done. Next meeting.

Life was **OK**. And that was exactly the problem.

### The OK plateau

Psychologists have a name for this: the **OK plateau**. It's the point where you're good enough at something that you stop getting better. You type at the same speed for twenty years. You drive the same way since your driving test. And you use AI the same way since the first time it impressed you.

Summarising notes with AI is useful. It's also the AI equivalent of using a Ferrari to go to the bakery.

### Jump #1: from summaries to an agent

So one day I asked myself a dangerous question: *what if the notes did something on their own?*

I built an agent to act as the **program manager** of the initiative. After every meeting it updates the minutes, creates the tickets for each task and keeps everything in sync. I can schedule it and forget about it (well, almost).

*Funny side note: some colleagues complained that my agent was too chatty on Slack. Plot twist: the agent wasn't the problem. The action points were piling up because not everyone was closing them on time, so the agent kept reminding us. Don't shoot the messenger. Especially if the messenger is a bot.*

And because I wanted *anyone* to be able to change it, not only developers, I had a slightly crazy idea: I wrote the agent's instructions directly on wiki pages. Transparent, editable by anyone. Very proud. Again.

Plateau number two.

### Jump #2: from one agent to a scaffold

The real question wasn't *how do I automate my meetings?* It was *how do I help other people automate theirs?*

So I moved everything into a proper repository and turned it into a **scaffold**: guidelines and building blocks that anyone can use to create their own agents for tasks beyond coding. One agent saves me time. A scaffold multiplies it.

### So what?

The OK plateau doesn't feel like a plateau. It feels like success. That's what makes it dangerous.

And one more lesson, learned the hard way: the real bottleneck isn't the agent, it's **adoption**. I can build the nicest agent in the world, but if people aren't engaged with the project behind it, it won't help anyone. Tools don't change habits. People do.

Try this: pick one thing you already do with AI and ask *"what if it went one step further?"* Not ten steps. One. Then do it again next month.

Now if you'll excuse me, my agent just created three tickets for me. I think it's starting to enjoy this more than I do…
