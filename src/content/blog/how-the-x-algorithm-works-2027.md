---
title: "How the X Algorithm Actually Works in 2027 (and What to Do About It)"
summary: We read X's published For You code and pulled out what marketers at AI, tech, and crypto companies should do differently in 2027.
date: 2027-01-01
author: Grow With Guava
---

We've produced events for tech, AI, and crypto teams long enough to know that people remember the conversations they had in the room. X works in a surprisingly similar way. The posts worth writing are the ones someone wants to pass along to a colleague.

X publishes the code behind its For You feed in [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm). We checked that code on January 1, 2027. Its latest update was on December 24, 2026. Here's what we found, and how we'd use it.

## TL;DR

- X predicts how each viewer will react to a post. Ranking weights apply to those predictions, not to the number of likes or replies a post has collected. [Code](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/README.md#scoring-and-ranking)
- Make things people want to send privately, quote, or reply to. Those actions carry more weight than a like. [Weights](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs)
- Lead with original posts and space them out. Avoid asking people to reply, share, or click just to boost engagement. [Scoring code](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/xai-value-model/scoring.rs), [engagement filters](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/scoring/value_model.rs#L224-L243)
- Test your launch and webinar posts the way you'd test a landing page, and judge them by conversations with the right people.

## What the code shows

### How a post gets into For You

**From the code:** For You mixes recent posts from accounts a viewer follows with posts from accounts they don't. A transformer model called Phoenix reads the viewer's recent engagement and predicts how likely that viewer is to take each action on each post. Those predictions are multiplied by weights and added together. A separate visibility system decides whether a post can appear at all. [Overview and scoring](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/README.md#overview)

**From the code:** These are selected defaults from [vm-ranker/params.rs](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs):

| Predicted action | Weight |
| --- | --- |
| Share the post by copying its link | 20 |
| Quote the post | 7 |
| Reply | 5 |
| Share by direct message | 5 |
| Follow the author | 4 |
| Share | 2.118 |
| Repost | 1 |
| Like | 0.708 |
| Open a link in the post | 0.2 |
| Mark as not interested | −61.8 |
| Mute the author | −58.8 |
| Block the author | −31.2 |
| Report the post | −234 |

**From the code:** X warns in its own comments that these weights shouldn't be read as trade-offs between counts. Negative weights are large partly because negative actions are rare. One report does not cancel a fixed number of likes. [Explanation in the scoring code](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/xai-value-model/scoring.rs#L30-L58)

### Original posts get more room

**From the code:** When several posts from the same author compete for one viewer, each additional post is discounted. Posts from accounts the viewer doesn't follow are multiplied by 0.75, and the same discount applies to replies and reposts. Posts older than 48 hours are filtered out. [Scoring adjustments](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/xai-value-model/scoring.rs#L393-L488), [discount default](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs#L301-L305), [filters](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/README.md#filtering)

**From the code:** On original posts, the reply weight rises from 5 to 20 when the viewer and the author follow each other. Smaller or less-seen authors can also get a lift: some recent original posts with few views are moved up the feed. [Mutual-follow reply weight](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/xai-value-model/weights.rs#L142-L149), [default weights](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs), [cold-start code](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/home-mixer/scorers/author_cold_start.rs)

**From X:** In April 2026, Nikita Bier, then X's head of product, said most complaints about low reach came down to posting too much in a short time, long periods of inactivity, or weak content. [Bier on low reach](https://x.com/nikitabier/status/2047698361625817107)

### What changed late in 2026

**From the code:** December brought several changes to the published defaults:

- The quote weight went from 5 to 7, and the like weight from 0.5 in early November to 0.708. The direct weight for opening a video dropped to 0. [Early November defaults](https://github.com/xai-org/x-algorithm/blob/b508926/vm-ranker/params.rs), [December commit on quote weights](https://github.com/xai-org/x-algorithm/commit/613091d), [current defaults](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs)
- When X labels a post as promoting replies, shares, or clicks, the corresponding predicted action is left out of its score. A post flagged for promoting shares loses credit for all three types of sharing. [Labels](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/home-mixer/scorers/vm_ranker_engagement_labels.rs), [scoring effect](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/scoring/value_model.rs#L224-L243)
- The ranker removes duplicate content within the same feed request, keeping the highest-scoring version when posts or media repeat. [Content deduplication](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/scoring/content_dedup.rs)

**From the code:** Earlier versions of the published model used a sample ported from Grok-1. The repo now publishes the production Phoenix implementation. A separate `grok_analyze` signal currently has a weight of 0. [Phoenix documentation](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/phoenix/README.md), [Grok analysis weight](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs#L156)

### Links and video

**From the code:** We didn't find an explicit penalty for including an external link in the published scoring weights. Predicted link clicks add a small amount.

**From X:** In July 2026, asked whether X had stopped penalizing links, Elon Musk replied that X hadn't done so for over a year. [Musk on links](https://x.com/elonmusk/status/2082273378749268440) In April 2026, Bier said posts need to contain something people can react to, referring to accounts that mostly posted headlines and links. [Bier on headline posts](https://x.com/nikitabier/status/2046291124457763288)

**Community claim:** Many marketers still recommend putting every link in the first reply. It's worth testing, but the published scoring code doesn't show that hiding the link improves reach.

**From the code:** For video, the current score includes how long a viewer is predicted to keep watching. X also passes video labels to the ranker, including third-party watermarks, static or near-static video, and low resolution. [Video scoring](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/xai-value-model/scoring.rs), [video labels](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/home-mixer/scorers/vm_ranker_engagement_labels.rs)

**From X:** In November 2026, @XCreators said posts with video get five times the reach and engagement. X didn't publish the methodology in that post, so we'd treat it as a reason to test video rather than a forecast. [@XCreators on video](https://x.com/XCreators/status/2123886385828684073) X also launched native video clips in November. Each clip credits the original video, and both creators can earn through Original Content Rewards. [@XCreators on clipping](https://x.com/XCreators/status/2119892170224074832)

### Premium, long-form posts, and creator pay

**From the code:** We found no fixed Premium multiplier in the published For You weights. A published model related to replies does take the reply author's verification status as an input. [Reply model](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/phoenix/xrex/models/recsys_reply_two_tower_v2_model.py#L266)

**From X:** Bier wrote in July 2026, "Paid status has nothing to do with reach." [Bier on paid accounts](https://x.com/nikitabier/status/2075989802458198136) In December 2026, X reposted an announcement that all users, not only Premium subscribers, can now publish Articles. [Articles announcement](https://x.com/singhai/status/2136260380812779717)

**From X:** Original Content Rewards replaced Creator Revenue Sharing in September 2026. [@XCreators on the change](https://x.com/XCreators/status/2097371482804363669) For brands working with creators, original clips and commentary are a better brief than copied or reposted material.

**Community claim:** In December, some creators said X had paused their monetization for reused content. We couldn't confirm the scale of this with X. [One creator's account](https://x.com/MaggyGam/status/2131417190511579325)

## A growth playbook

These are our recommendations based on the sources above.

### 1. Turn one piece of work into a useful original post

Take a launch, a customer call, or an event and extract one lesson. For an AI company, show the prompt or workflow before and after you fixed it. For a crypto project, explain a product decision that confused new users. Write it so the post is useful even if nobody clicks.

### 2. Make things people forward

Checklists, benchmark templates, and short breakdowns are easy to send to a coworker. Before publishing, ask: who on a marketing or engineering team would DM this to someone else, and why?

### 3. Publish a quote worth arguing with

Give readers a specific, defensible opinion. "Most AI launch videos show the interface too late" invites a better conversation than "What do you think? Comment below!" Don't manufacture outrage; muted and blocked accounts are part of the ranking too.

### 4. Plan the distribution around freshness

Space out launch posts instead of publishing the announcement, video, thread, and team quotes within minutes. Have founders and teammates write their own observations rather than reposting identical clips. Stay around after publishing to answer replies.

### 5. Test links and formats for two weeks

Alternate between standalone posts with a link and standalone posts that point to a link elsewhere. Try native video for one product demo and an Article for one deeper guide. Keep the topic similar so the comparison means something.

### 6. Build relationships before you need them

Reply to customers, builders, and other marketers with something specific: a result, a counterexample, or an introduction. Use AI for research and first drafts, but have a person review what goes out. X's developer guidelines restrict identical cross-posting and unsolicited automated replies. [X developer guidelines](https://docs.x.com/developer-guidelines)

### 7. Review the conversations, not just impressions

Each week, look at your best post and note who replied, who followed, and whether anyone started a sales or partnership conversation. If a post brought in the right buyers, make another one with new material.

## Repos and tools

- [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm): X's current For You algorithm.
- [twitter/the-algorithm](https://github.com/twitter/the-algorithm): the older 2023 release, useful only as historical context.
- [X's Under the Hood code](https://github.com/xai-org/x-algorithm/tree/303c941ad2758d42e51c1224782d25782e9dcdb6/under-the-hood): the code behind the report that shows visibility labels on an account. [@Safety's overview](https://x.com/Safety/status/2120656748616773997)
- [Official X MCP servers](https://docs.x.com/tools/mcp): connect an AI assistant to X for search and research.
- [xdevplatform/xurl](https://github.com/xdevplatform/xurl): X's official command-line tool for its API.
- [sergebulaev/x-skills](https://github.com/sergebulaev/x-skills): third-party agent skills for drafting X posts and replies.
- [Postiz](https://github.com/gitroomhq/postiz-app): open-source social media scheduling.

## What's unverified

- **Experiments:** X runs experiments on some users and doesn't publish every filtering rule or prompt, so a given viewer's feed may differ from these defaults. [Experiments and configuration](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/README.md#experiments-and-configuration)
- **The `post_video` signal:** this prediction has a weight of 25 in the [published weights](https://github.com/xai-org/x-algorithm/blob/303c941ad2758d42e51c1224782d25782e9dcdb6/vm-ranker/params.rs). The repo doesn't clearly explain what the action represents, so we don't read it as a bonus for every video.
- **Video-quality labels:** we can see that X collects labels such as watermarks, but we couldn't confirm how the current ranker changes scores because of them.
- **Link placement:** we haven't verified whether putting links in the main post or in a reply performs better across accounts.
- **Communities:** X announced in April 2026 that it would retire Communities, and later reports differ on what remains. [TechCrunch](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/)

The code will keep changing. Check the repo before treating any weight here as permanent.
