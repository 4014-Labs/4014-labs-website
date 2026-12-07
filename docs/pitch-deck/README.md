# Idea investor deck — working draft

Prepared 2026-11-19 for preseed/seed conversations; positioning updated 2026-11-29.
11 main slides, an appendix divider, and 7 supporting slides. No fundraising ask, as requested.
This is the current standalone investor draft in the 4014 Labs website repo.
It is separate from the older React deck in `src/deck/` and is not wired into
the website build or published route.

Preview: serve this directory with `python3 -m http.server 3010 --bind 127.0.0.1`.
Open http://127.0.0.1:3010. Arrow keys move between slides; the print button
produces landscape slides. Videos open on YouTube. The deck uses the current
landing page's colors, logo, Space Grotesk headings and Inter body text. Fonts
load from Google Fonts; system fonts are the offline fallback.

## Editorial basis

- Original reference: https://4014labs.com/deck/ (deployed deck inspected
  2026-11-19). The local `4014-labs-website` checkout in Documents is offloaded
  to iCloud; its source could not be read. Deployed bundle contains nine slides:
  company, sandbox, advantages, fitness, video edits, two image-edit examples,
  TestFlight app, app walkthrough. Preserve the demonstration-first spirit,
  replace the outdated app distribution story.
- Current design: `apps/web/components/idea-landing/physics-markup.ts`,
  `physics.css`, `showcase.ts`, `app/layout.tsx`.
- Pricing: `apps/web/lib/developer/subscription-catalog.ts`: Basic $15,
  Pro $50, Studio $200; weekly credits 2,250 / 8,250 / 35,000;
  top-ups 600 credits/$, $6 minimum. Availability flags in this legacy catalog
  are not live checkout status; do not use them to claim purchases are disabled.
- Agent setup: `apps/web/lib/agent-connections/README.md`. Approval flow is
  implemented; production rollout and SDK compatibility have separate gates.
  Deck describes the established account + API credential + SDK workflow,
  without claiming universal one-click onboarding.
- Technical basis: sibling `idea-product-system/system/company-essence.md`,
  `system/architecture.md`, and founder statements in this conversation.
- Benchmarks: sibling `idea-product-system/documents/product-theses/`
  `combinatorial-explosion-evidence-2026-11-08.md` and the linked September 23
  source memo. Historical, founder-reported, different renderers/hardware.
  279.474 / 67.215 = 4.158. 21.651 / 4.360 = 4.966.
- Distribution: `docs/creator-affiliate-program.md`. Creator program is built;
  invitations, recipient setup, and real Stripe E2E still have outstanding work.
  Slide describes the distribution strategy, not proven channel performance.

## Review before external use

All new slide copy is provisional. No current revenue, retention, customer
count, market-size estimate, or financial projection has been supplied or
invented. Add a traction slide when current figures are available. Confirm team
biographies before adding credentials; this draft names Blake and Paul only.

The compounding-effects argument is presented as a thesis, not a measured
1,000× speedup. The old 55× / 176× FLOPS and 10,000× price claims are omitted
pending comparable evidence. Historical benchmarks remain explicitly labeled.
Do not infer equal rendering quality from timing alone.

Simulation examples demonstrate execution of agent-authored programs, not
scientific validation. Shader/resource controls are not a claim of perfect
security. The model authors scenes; Idea supplies the execution environment.
Videos are existing showcase evidence, not claims that every prompt works on
every model. Runtime limits apply to individual jobs; agents can assemble clips.

This file is an implementation/editing guide, not a slide in the presentation.


## November 26 update: GPU execution, experiments, and agent swarms

The founder asked to save the positioning through QuillHarness and update the new
deck. This November 19 draft is the newer deck; the September deck in
`/Users/q/Documents/Dev/4014-labs-website/src/deck/` is unchanged.

Source: `idea-product-system/documents/product-theses/gpu-experiment-loop-2026-11-25.md`,
QuillHarness source I-107 and Direction CL-000004. This develops the earlier
software-for-agents and Combinatorial Explosion theses. On-demand execution is
an enabling infrastructure advantage; the stronger sell is the autonomous
experiment loop and the intervention data it can preserve.

Changes: updated the cover and environment-setup problem; added on-demand GPU,
experiment-data, and agent-swarm slides; revised the compounding slide around
study → create → evaluate → revise/reuse. Existing showcases, historical
benchmarks and their qualifications, business model, and distribution remain.
The PDF is regenerated from this HTML.

Evidence boundaries:

- Customers avoid managing GPU instance lifecycles and dedicated idle capacity.
  The service still manages hardware and queues; zero latency and unlimited
  concurrency are not claimed. Other managed services also exist.
- Retaining alternatives, exact changes, failures, costs, and evaluations could
  create data unavailable from final public videos. Retention and reuse require
  appropriate rights. Data accumulation alone is not proof of a moat.
- Shared code, measurements, and cached results support coordinated agents.
  Machine-local locks and per-process budgets do not establish a distributed
  scheduler or a global swarm budget.
- Improvement must be checked against independent judgments, held-out examples,
  and audience outcomes. Optimizing an agent's own score is insufficient.
- Self-improvement means better tools and production methods; automatic model
  training is not implied. Better virality has not been established.
- The KingTakesKing study profiled four opening-minute clips and reviewed 54
  listings. It demonstrates analysis, not an end-to-end autonomous production
  swarm or causal audience lift.

Next proof: give agents the same original video brief in this environment and a
credible alternative stack. Track time to usable draft, human intervention,
cost including failures, revision accuracy, blind viewer preference, and the
cost of a second similar production. Preserve unsuccessful experiments too.

## November 29 update: AI as the user

Founder-directed opening: immediately after the title, a statement-only slide
contrasts “AI-powered tools for humans” with “tools for AI as the user.”
The next slide develops the founder thesis: thousands of human-oriented apps
versus a few generalized tools where agent-written code defines the use case.
It introduces generalized vision capabilities through the custom GPU sandbox;
rendering and analytics are applications of that environment. These are
positioning statements, not a measured count of apps or a cognitive benchmark.
All later slides retain their content and are renumbered. PDF regenerated.

Opening refinement: “AI doesn’t think like humans.” now fits on one line.
Replaced the human/agent comparison columns with direct founder positioning:
separate wrappers for every human use case are pointless; give AI generalized
capabilities through code execution environments. The sandbox applies that
thesis to vision. This is the founder’s strategic argument.

The latest founder revision replaces the wrapper-app argument with human use
cases versus generalized AI capabilities: “AI doesn’t care about your use case.”
Video, space launch simulation, sports, security, medical, and industrial footage
illustrate the breadth of the positioning thesis. These examples do not claim
validated medical, security, or aerospace deployments. The slide concludes with
a code execution sandbox with generalized vision capabilities.

The sandbox conclusion now occupies a standalone two-line slide immediately
after the human/AI argument, with no label or footer. PDF regenerated.

The execution-bottleneck slide now states the founder thesis that AI cannot act
on the vast majority of what it already knows, and that improving models still
need better tools and execution environments. “Vast majority” is positioning,
not a measured capability percentage; the earlier 10% phrasing is not used.

## December 4 relocation

Moved the complete draft, assets, and both PDF exports from
`video_chatbot/docs/pitch-deck/` into this website repository at
`docs/pitch-deck/`. Edit this copy going forward. The older deck in
`src/deck/` is preserved. No deployment was performed.


## Notes retained when removing slide footers

- Idea by 4014 Labs  67idea.com
- Idea · Tools for AI as the user  Our custom sandbox for visual computing
- Idea · Tools for AI as the user  More intelligence needs somewhere to execute.
- Access through idiotproof  Account → funding → agent connection → render
- Created with AI agents. Rendered with Idea.  Click a film to watch.
- Rendering is an application of the sandbox.  It is not the limit of the product.
- Built for agent-authored work  Bounded jobs, not a general-purpose VM.
- Infrastructure built for intermittent agent workloads  Queueing, uploads, and processing still take time.
- Historical internal tests, September 2026. Different renderers and hardware (Idea P4; Modal L4). Workflow comparisons, not universal speed or equal-quality guarantees.
- Building on the “Combinatorial Explosion” thesis  Independent feedback must test what improves.
- Our moat thesis: participation in production can create data that public scraping cannot reconstruct. Controlled viewer tests and audience outcomes must establish whether changes help.
- Current foundation: programmable execution, analysis, rendering, caching, and resumable jobs. Reliable autonomous improvement is the system we are building toward.
- Current catalog. Weekly allowances do not roll over; five-hour windows allow 25% of the weekly allowance. Metered GPU processing uses 1×, 2×, and 8× credit rates.
- Built: referral links, attribution, reporting, and creator accounting.  Channel growth is still to be proven.
- 4014 Labs  wordgrammer@4014labs.com · paul@4014labs.com
- 4014 Labs  67idea.com


## December 5: Claude setup and self-contained execution

Founder-confirmed product update: existing Idea accounts connect from the setup page into Claude chat through the prefilled MCP connector link. No manual secret-key entry, Claude Code, GitHub connection, or local installation is required. MCP connects to Idea’s container with tools preinstalled. This supersedes the earlier onboarding qualification above; setup is distinct from account signup.

Slides 6, 9, and 18 now explain this flow. The example request is illustrative, not a captured customer interaction or measured outcome. The potential social application remains a future product hypothesis and has not been added to the deck. Existing PDF exports predate these changes.


## December 6: appendix organization

Moved the two showcase slides, self-contained execution architecture, on-demand GPU details, historical benchmarks, agent roles, and detailed pricing after the closing slide into an appendix. Slide content is retained. Main slides are numbered 01–11 where labels are present; supporting slides are A1–A7. The main narrative after slide 5 remains provisional pending the planned restructuring. PDF exports have not been regenerated.
