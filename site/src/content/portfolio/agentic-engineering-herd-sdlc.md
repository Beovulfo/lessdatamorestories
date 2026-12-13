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

Since May 2025 I write code exclusively with AI agents. The bottleneck stopped being typing and became **trust**: how do you let agents work on their own without reviewing every line yourself?

## The approach

`herd-sdlc` is my answer in progress. Instead of supervising code, I design the *harness*:

- Agents with clear roles across the software lifecycle: planning, building, testing and reviewing.
- A review step that can't be skipped, where the reviewer is a model one level above the builder.
- Sensors and checks that turn "it looks fine" into evidence.

## What I learned

Don't ask if it's possible, ask how to make it work. The job moves from writing code to hiring the right agent for each task and defining what "done" means.
