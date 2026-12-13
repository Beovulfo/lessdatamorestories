---
title: "Engineering with a team of agents"
org: "Open source · herd-sdlc"
role: "Creator"
sector: "AI engineering"
summary: "A harness for letting AI agents build software autonomously, with reviews that cannot be skipped. Built with Claude Code."
skills: ["Claude Code", "Agentic workflows", "SDD / TDD", "Harness engineering"]
order: 2
featured: true
link: "https://github.com/Beovulfo/herd-sdlc"
linkLabel: "See the repo"
---

## The idea

Since May 2025 I have written all my code with AI agents. The bottleneck is no longer typing but **trust**: how do you let agents work on their own without reviewing every line yourself?

## The approach

`herd-sdlc` is my answer, still in progress. Instead of supervising code, I design the *harness* around the agents:

- Agents with clear roles across the software lifecycle: planning, building, testing and reviewing.
- A mandatory review step, where the reviewer is a more capable model than the builder.
- Sensors and checks that turn "it looks fine" into evidence.

## What I learned

Don't ask if it's possible; ask how to make it work. The job shifts from writing code to choosing the right agent for each task and defining what "done" means.
