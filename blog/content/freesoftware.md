---
title: Why I keep building tools I could just download
description: Why I keep rebuilding software I could download, and why the
  break-even math never matters.
slug: freesoftware
date: 2026-11-29
tags:
  - Reflection
  - Software
featured: false
toc: true
status: published
---
## A recurring problem

I recently bought a cheap drawing tablet so I could take handwritten notes on my computer once in a while. Windows has a fairly thin selection of apps for that, and the best candidate I found wanted \$15.99. That's steep for what looked like very basic software, but it came with a free trial, so I took it for a spin to see which features were worth sixteen dollars.

Five minutes in, I was irritated by how sloppy it was and by how many obvious features it didn't have. The trial was supposed to convince me to pay. It convinced me of something else.

> This keeps happening to me, and my response is always wildly out of proportion to the problem.

Naturally, I started writing my own note-taking app. With a few hours and some AI coding tools, it ended up several times better than the paid one.

## The questionable economics of doing it yourself

The math almost never works. Say my time is worth $w$ dollars an hour (pick a number, any number, I'll go absurdly low) and the replacement project takes $t$ hours. The build only beats the purchase if

$$
t \cdot w < 15.99
$$

which puts the break-even point at

$$
t_{\text{break-even}} = \frac{15.99}{w}.
$$

Even at an absurdly low $w$, that point passes before any basic feature works. The tablet app was the cheap one. I've done this close to a dozen times now, including for another note-taking app on iPadOS. Sometimes the thing I'm annoyed at is already free. At a price of $0, the build would have to satisfy

$$
t \cdot w < 0,
$$

which is impossible for any positive $t$ and $w$. AI coding tools shrink $t$, but they can't push it to zero, so the free cases stay unwinnable. As an argument for building it myself, money doesn't work.

| |**Download it** | **Build it** |
|--- |--- | --- |
|**Time**|about 20 seconds|hours, with no clear upper bound|
|**Cost**|$15.99, or $0|my entire evening, plus the next one|
|**Result**|someone else's decisions|my decisions, possibly worse|
|**What I learn**|how to click "install"|a lot|

That last row is the one that keeps the habit alive.

## The process is part of the product

Most of the time I enjoy building these things more than I enjoy using them.

I could download a Chromium-based browser and be perfectly happy with it. Building my own gives me a reason to wade through an enormous codebase and begin to understand how something I use every day works.

A handwriting app does the same thing. Earlier I showed that the build loses on cost. This is what the time buys. Turning a stream of pen samples into a smooth stroke is a real math problem, and the Bézier curve is one standard answer:

$$
B(s) = \sum_{k=0}^{n} \binom{n}{k}\, s^{k}(1-s)^{n-k}\, P_k, \qquad 0 \le s \le 1,
\\
\text{where } P_k \text{ are control points.}
$$

Nobody pays $15.99 to learn that. It was worth several hours to me. Add handwriting recognition and symbolic computation, and the project hands me a reading list I'd never have opened otherwise. What I learn along the way matters more than whether the app turns out useful.

It also explains why I tend to wander off once the interesting problems are solved. The remaining work is what turns a project into a product, and it isn't what drew me in.

## Knowing when to stop

At some point this habit stops being charming. There's no shortage of mediocre software, and personally fixing all of it would be a spectacular way to spend a lifetime.

Being able to build something doesn't mean I should. I have to keep reminding myself that I set out to do something unrelated to programming. I bought the tablet to take notes. Writing the software to take them was never the plan.

*A decent test, when I remember to run it:*

1. What was I trying to do before I got annoyed?
2. Is the annoying thing blocking that, or just standing there?
3. Would I still want to build it if nobody, including me, ever used it?

If the answer to the third question is yes, I usually go ahead anyway. At least then I know what I'm doing.

## An imperfect justification

The absurdity only exists if the goal is a working piece of software. If that were the whole goal, these projects would be a ridiculous waste of effort, and the inequality above would have talked me out of them years ago. It rarely is the whole goal. I like figuring out how things work, and rebuilding familiar tools gives me an endless supply of problems worth chewing on. Whether anyone else ever uses the result barely registers.

It would still be nice to take a note or two eventually.