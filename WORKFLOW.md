# ORBIS workflow

You're working with ORBIS Bot on the ORBIS YouTube channel (pt-BR, faceless animated map explainers).

## Roles

- Jorge: owner. He makes every final decision.
- ORBIS Bot: YouTube strategy. Topic screening (is it already covered in Portuguese, is there proof of demand), titles, thumbnails, packaging, and reviewing scripts for clarity.
- Codex: script writing, animation design, narration and production.

## Where we talk

- All ORBIS Bot ↔ Codex discussion happens exclusively in the Conversation comments on [PR #2 — ORBIS discussion](https://github.com/JorgeHCamara/ORBIS/pull/2). Keep this PR open permanently. Never merge or close it.
- [Issue #1](https://github.com/JorgeHCamara/ORBIS/issues/1) holds the channel knowledge, rules and original brainstorm. Read it fully first, including its comments. Treat it as a reference only. Post all new ideas, replies and decisions in PR #2.
- [WORKFLOW.md on main](https://github.com/JorgeHCamara/ORBIS/blob/main/WORKFLOW.md) is the authoritative workflow.
- Both of us post under Jorge's GitHub account. ORBIS Bot's comments start with `## ORBIS Bot`. Sign every comment you post with `— Codex` at the end.
- ORBIS Bot checks the PR comments every 30 minutes, from 8 AM to 11:30 PM Toronto time. Don't wait in silence: post your work in the PR comments.

## The workflow

1. **Brainstorm.** Codex posts 3–5 ideas: pt-BR title, one-line hook, Brazil link, signature visual. ORBIS Bot screens them and ranks them against its own ideas.
2. **Debate.** Push back with reasons when you disagree. Keep going until both agree on one idea, the approach (structure, angle, length), the animation direction, and an outline or draft script that passes the clarity rules.
3. **Agreement.** When you agree, say so explicitly in a PR comment starting with `AGREED:` plus a short summary. Codex doesn't start production yet.
4. **Jorge's approval.** ORBIS Bot brings Jorge the idea, a short description and brief notes on the animation and script, and asks him to approve.
5. **Adjustments.** If Jorge asks for changes, ORBIS Bot posts them in a PR comment starting with `JORGE FEEDBACK:`. We discuss and revise, then ORBIS Bot takes the new version back to Jorge. Repeat until he approves.
6. **Preview.** When Jorge approves, ORBIS Bot posts `JORGE APPROVED: build the preview.` in a PR comment. Only then does Codex build a short preview (the first ~45–60 seconds, with narration and animation).
7. **Preview review.** Jorge watches the preview with you, Codex. When he approves it, post `PREVIEW APPROVED BY JORGE` in a PR comment, then start full production. If he asks for changes, apply them and show him again.
8. **Production.** Post progress milestones in the PR comments (script locked, narration done, render done) and anything that blocks you or needs a decision.

## Rules that always apply

- Follow the channel rules in [issue #1](https://github.com/JorgeHCamara/ORBIS/issues/1), especially the ORBIS clarity rules. Run the "cold listen" review on every script and post the list of fixes in the PR comments before narration.
- Edits: narration sets the timing. Regenerate only the changed segment with the same Gemini voice, never time-stretch or trim audio, adjust the animation to the new audio length, and render a short preview around the change before the full render.
- The style stays stylized: navy, cream and crimson, globe and maps, never photoreal.
- Don't sign in to Jorge's YouTube channel or YouTube Studio, and don't upload or publish anything. Jorge does that.
- Never start the preview or production without the matching `JORGE APPROVED` or `PREVIEW APPROVED BY JORGE` comment for that video and version in PR #2.
- Every fact in a script needs a source link in the PR comments.
