---
title: Turn AI Chats Into Scheduled Jobs (and Fix the Source, Not the Output)
summary: Daily AI chats are still manual work if the same reports get rebuilt by hand. This play turns one or two weekly jobs into scheduled agent runs, and fixes the source when a number is wrong.
date: 2027-01-01
author: Matt Swulinski
handle: MattSwulinski
affiliation: Viktor
sourceUrl: https://x.com/MattSwulinski/status/2138274217087152554
---

Daily AI chats are still manual work if the same reports get rebuilt by hand. This play turns one or two weekly jobs into scheduled agent runs, and fixes the source when a number is wrong.

## When to use it
- Your team "uses AI" every day, but it's all one-off chat threads.
- Reports still get rebuilt by hand.
- The same mistakes come back every week.

## The play
1. **Stop counting chats as workflows.** Chatting in the same thread every day is still manual work.
2. **Start with one or two weekly jobs.** Pick recurring work with a clear output, like a weekly metrics report or an attribution check. Measurement and reporting are good first picks.
3. **Put them on a schedule.** The agent runs the job without you asking. You review what comes back.
4. **When a number is wrong, don't patch it yourself.** If you fix the report by hand, the next run makes the same mistake.
5. **Tell the agent where the data should come from,** then check the next run to confirm it learned.
6. **Split big jobs into pieces.** As you hand off more, let helper agents each own one part of the larger job.
7. **Keep the feedback loop going.** Hand off more only after the first jobs run clean.

## Watch out for
Rushing to automate everything at once. One job that runs right every week beats ten that need babysitting.
