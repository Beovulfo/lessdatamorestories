// Usage: npm run new -- "My post title" [category]
import fs from 'node:fs';
import path from 'node:path';

const title = process.argv[2];
if (!title) { console.error('Usage: npm run new -- "My post title" [category]'); process.exit(1); }
const category = process.argv[3] ?? 'Data storytelling';
const slug = title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const dir = path.join('src/content/blog', slug);
if (fs.existsSync(dir)) { console.error(`Already exists: ${dir}`); process.exit(1); }
fs.mkdirSync(dir, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, 'index.md'), `---
title: ${JSON.stringify(title)}
description: "One sentence that makes people want to read this."
pubDate: ${today}
categories: [${JSON.stringify(category)}]
tags: []
# cover: ./cover.jpg      # drop an image in this folder and uncomment
# coverAlt: "Describe the image"
draft: true
---

Start with the story, not the data.
`);
console.log(`Created ${dir}/index.md (draft: true — set to false to publish)`);
