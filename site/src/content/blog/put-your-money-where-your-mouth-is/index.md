---
title: "Put your money where your mouth is"
description: "The post discusses a data analysis project focusing on salary distributions for popular job description words in the US. The author modified the code and generated a poem…"
pubDate: 2024-03-29
categories: ["Data storytelling"]
tags: ["data science", "viz"]
cover: ./cover.png
coverAlt: "Put your money where your mouth is"
legacyUrl: "/2024/03/29/put-your-money-where-your-mouth-is/"
---

Once upon a time, I read this cool X-post shown below. Yan here is trying to create a story from the Craiglist’s rental titles in the San Francisco Bay Area. The graph is a bit advanced because it is using density distributions and a lot of statistics… However, he provides a nice Legend explaining how to interpret the data and the visuals help to get the main message: “Nice and Clean are used for low-rent ads?”.

All of a sudden I started to wonder what would happen if we do a **similar analysis with the job offers and their salary**! Evil, right? 🙂 The result is shown in Figure 1.

![Figure 1. Salary distributions for the 15 most popular words found on job descriptions in the US.](./jobs-ridgeline-by-text-usa.png)

*Figure 1. Salary distributions for the 15 most popular words found on job descriptions in the US.*

I downloaded the dataset from Kaggle “jobs-in-data” and did some text cleaning with a lot of copy-paste from [this page](https://www.analyticsvidhya.com/blog/2021/12/how-to-extract-key-phrases-using-tfidf-with-python/) (in case you are interested). Then, I refactored a lot Yan’s code to make it work with my data. The result can be summarised with a poem:

> In the world of job descriptions, there’s a divide,  
> ‘Strategic’ and ‘administrative’ are often underpaid,  
> Their work is varied, but their pay doesn’t provide,  
> It’s tough for them, their efforts often dismayed.
>
> But look over there, a different scene is found,  
> ‘Good’ and ‘corporate’ roles, they get paid quite well,  
> Their performance is measured, their pay does astound,  
> In this world, they’re the ones who excel.
>
> So here’s to those with various tasks, they bear,  
> May they find joy in their work, no matter what’s told,  
> And to the well-paid, with success in the air,  
> May they continue to thrive and their fortunes unfold.
>
> In job descriptions’ world, this tale is quite bold,  
> Where worth and wage, in verse, are artfully told.
>
> ChatGPT Poem

> 🚨 Stunning viz alert 🚨  
>   
> ❤️ A few days ago I stumbled on this graph by [@\_ansgar](https://twitter.com/_ansgar?ref_src=twsrc%5Etfw)   
>   
> ➡️ He agreed to share it with the R graph gallery:<https://t.co/710Gcurbcc>  
>   
> ➡️ I then asked [@joseph\_barbier](https://twitter.com/joseph_barbier?ref_src=twsrc%5Etfw) if he could translate it to [@matplotlib](https://twitter.com/matplotlib?ref_src=twsrc%5Etfw) and he nailed it!<https://t.co/j7x1VSwIEb> [pic.twitter.com/7disghqMVC](https://t.co/7disghqMVC)
>
> — Yan Holtz (@R\_Graph\_Gallery) [March 27, 2024](https://twitter.com/R_Graph_Gallery/status/1772981392898441302?ref_src=twsrc%5Etfw)

*Reference Post: the spark that fired my evil Data Scientist side…*

My evil DS is now wondering… what happens if we do this same analysis but for Glassdoor company scores instead of Salary offered? We would only need to join [this data](https://www.kaggle.com/datasets/davidgauthier/glassdoor-job-reviews) with [the one used here already](https://www.kaggle.com/datasets/ravindrasinghrana/job-description-dataset). Let me share my notebook with the code if you accept the challenge!
