---
title: 'AI tools and contributing to Oskari'
excerpt: "We welcome all pull requests and you are welcome to use AI tools to help you to contribute."
date: 2026-12-15 13:00:00 +0200
image: /resources/2026/AI_tools.jpg
tags:
  - developing, news
---

AI coding tools have changed how many people write code, and open source projects everywhere are working out what that means for contributions. [The OSGeo Board of Directors has published a statement on the use of AI in OSGeo projects](https://discourse.osgeo.org/t/statement-on-the-use-of-ai-in-osgeo-projects-osgeo-board-of-directors/156058). In a nutshell: “Policies regarding AI should be defined by, and determined by OSGeo projects themselves.” Even though Oskari is not an OSGeo Project (yet!), it's about time we address the use of AI.

## Let's keep it simple

Oskari’s AI rules are simple: we are **not** banning AI-assisted contributions, and we are not putting them in a separate, second-class queue. This applies to every repository under github.com/oskariorg. We welcome all pull requests, as long as contributors keep a few things in mind.

### A human reviews every pull request.

AI tools make it very easy to produce a lot of code quickly, but reviewing that code does not get any faster. Every pull request to Oskari repositories is reviewed by a person (at least for now).

We do not care whether a line of code was typed by hand, suggested by autocomplete or written by an AI agent. We care whether the result is good code. In practice, that means human-sized PRs: a focused change that a reviewer can read and understand in one sitting. Nobody wants to review a single PR with 3,000 lines across twenty-something files. Maintainers may ask for such a PR to be split up, explained further or closed.

Ideally, a PR solves a specific problem that has already been discussed in an issue or on the Oskari roadmap. You are of course also free to open a PR for new functionality or another improvement that has not been raised in an issue before.

### The contributor is the author and takes responsibility

Whoever opens the pull request is its author, and that person is responsible for every change in it, whatever tools were used along the way. Before you ask anyone to review your work, please read and understand what you are about to submit.

### Just mention it in the description

We’d like you to write your PR description yourself. Translation and copy-editing tools are fine, but pasting LLM output as your design rationale is not.

Still, you are free to use AI for your PRs; just let us know. If AI has assisted you, say so in the commit message (“Assisted-by:Copilot, for example) or in the PR description. It is a useful context for the reviewer. We are not trying to track which parts of the codebase were generated, and disclosing AI use is not a dealbreaker for your PR.

### Licensing and the contributor agreement

When you submit a pull request, you agree that your contribution is licensed under the same license as the repository, and you confirm that you have the right to submit it.

Contributions to Oskari are also covered by the [Oskari Community Individual Contributor License Agreement (v1.1)](https://gist.github.com/ZakarFin/55d8d375c0be3fea78d66fd74b0aae19). We tried to keep the it quite basic and simple.

When commiting a PR to any oskariorg repo, you are asked to sign the CLA. You sign it once with your GitHub account, and it covers your present and future contributions.

Under the agreement:

* you grant the Oskari Community a perpetual, worldwide, non-exclusive, royalty-free license to use, modify and distribute your contribution for the Oskari project,
* you keep the right to use your own code for any other purpose,
* you confirm the contribution is your original work and that you have the right to grant the license,
* you provide it "as is", and you do not have to support it unless you choose to,
* if any of the code is not original, you must say so clearly and give details of any third-party rights.

AI tools do not change this. Code that an AI tool reproduces from copyrighted material is still under that copyright. So, as far as you can, double-check the code AI generates: if it is reproduction of someone else’s code, it is not your original work, and the CLA requires you to say so.

## Keep the pull requests coming

None of this is meant to scare anyone off. We’d like to see more contributors to Oskari, not fewer. 

Use the tools that make you productive, including AI assistants, and send us pull requests. Just keep them reasonably small, understand what you submit, and tell us when AI has assisted you.
