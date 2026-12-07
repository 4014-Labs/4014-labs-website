# 4014 Labs investor deck: slide plan

Agreed December 6, 2026. This is the plan for revising the deck, not a record that the revisions are complete.

## Narrative

We need new abstractions for superintelligence. Build capabilities for AI agents so they can solve human problems through code, including applications we have not anticipated. Idea is the first consumer product built on that environment. The social app extends it through creator packages and shared, inspectable code.

Use 13 main slides. The first eight establish the thesis and make it tangible; the last five explain the business. Keep technical detail and additional demonstrations in the appendix.

## Main slides

### 1. 4014 Labs

- Company logo and name.
- Subtitle: "Bringing generalized video capabilities to AI agents."
- A clean cover with no video or additional explanatory copy.

### 2. Everyone is building for the wrong user.

- "Everyone is building for the wrong user. They are starting with human use cases."
- "Solve problems for AI agents. They solve human problems through code."
- Establish the paradigm shift before explaining the implementation.

### 3. AI doesn’t think like humans.

- Agents need capabilities they can combine across applications.
- Apps constrain agents to workflows their developers anticipated.
- Do not constrain AI to things humans already know how to ask for.
- Focus on how agents use capabilities; reserve the domain examples for slide 4.

### 4. Market opportunity

- Small corner label: “MARKET OPPORTUNITY”.
- Main headline: “Most people’s idea of video editing is 1,000× too small.”
- Supporting statement: “Video editing is transforming information across time and space.”
- Show creative and noncreative applications, including sports movement analysis, industrial measurements, and visual communication between agents.
- The 1,000× phrase is deliberate rhetoric about the breadth of the category, not a measured market-size or performance claim.
- Establish the expansion opportunity without forcing a conventional TAM chart onto the slide. Keep the initial paying customer clear elsewhere; prepare market-sizing evidence separately for discussion or an appendix.

### 5. The execution bottleneck

- AI cannot act on much of the knowledge it already has.
- Models will get smarter, but their ability to act remains constrained by their tools and execution environments.
- Closing emphasis: “Better models need better tools and execution environments.”

### 6. Why we don't use diffusion models?

- Headline: “Diffusion models do not scale well with intelligence.”
- Connect this claim to the control a more capable agent can exercise over a video.

- Core distinction: “A prompt describes intent. Code defines behavior.”
- Preserve executable structure agents can inspect, measure, modify, and reuse.
- Explain why the underlying representation matters without a technical lecture on diffusion.
- Precision: prompts and learned representations can carry meaning. The distinction is semantic intent versus explicit executable control, not a blanket claim that diffusion inputs have no meaning.
- Code preserves the structure actually represented in the program; it does not automatically preserve every property of the real world.

### 7. AI only needs one thing.

- The reveal: “A code execution sandbox with generalized vision capabilities.”
- Preserve the sparse, emphatic presentation.

### 8. Idea today

- One-click setup for an existing Idea account.
- Make and analyze videos inside Claude chat.
- No manual secret-key entry, Claude Code, GitHub connection, or local installation required.
- Show one compelling actual interaction and result. Do not present an illustrative prompt as a captured customer interaction.
- The MCP connection reaches our container with tools already installed.
- CTA: “Connect Idea to Claude”.
- Setup link: https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=idea&connectorUrl=https%3A%2F%2Fdev.67idea.com%2Fmcp
- Clearly distinguish setup from account signup.

### 9. Next: a community agents can build on

- The social app is already under development, but is not ready to launch.
- Each creator gets a Python package internal to the platform.
- Every video must be associated with a package.
- Creators can inspect one another’s code and share user-generated code.
- Agents can explore these packages while making videos.
- Humans discover capabilities through videos; agents explore the programs behind them.
- Confirm whether cross-creator reuse means direct import/execution, code inspection and adaptation, or both before claiming a specific mechanism.

### 10. Business model & go to market

- Creators are paying customers; viewers watch for free.
- Creators pay for creation tools and execution. This is not a model centered on paying creators for audience attention.
- Growth loop: discover a video → inspect its code → create something new → share it.
- Explain how the first creators are acquired, using demonstrations and creator communities. Any affiliate program is an acquisition tactic, not the core business model.
- Present the acquisition loop as a strategy until supported by usage and conversion evidence.

### 11. Why this compounds

- Experiments leave useful code, measurements, methods, and evidence.
- Community contributions can expand the capabilities available to agents.
- Two experimentation loops: improve work within a product, and test new product hypotheses on the same environment.
- The defensibility thesis is the execution environment plus the capabilities and evidence accumulated through using it.
- Distinguish this thesis from demonstrated network effects or proven autonomous improvement.

### 12. Team & next milestones

- Explain what Blake and Paul have built together and why their backgrounds matter.
- Identify what remains to launch and prove, including the social app.
- Use supplied, verified milestones and metrics; do not invent traction, launch dates, or fundraising terms.
- Fundraising ask remains a separate decision; it has not been added to this plan.

### 13. The human payoff

- “By building for AI as the user, we make software more seamless for humans.”
- Close the loop with the opening thesis.
- Include a clear product CTA with the existing-account requirement if using the Claude setup link.

## Thread through the deck

“New abstractions for superintelligence” is the through-line, not an additional abstract slide. Slide 3 introduces the capabilities agents need. Slide 4 shows the market opportunity, slide 5 explains the execution bottleneck, slide 6 applies that argument to diffusion, and slide 7 reveals the sandbox. Slide 9 shows how agents can discover code packages through videos.

“Above software” describes the ambition, but needs a concrete explanation rather than an unsupported category label. The package mechanism is the current way to make that ambition understandable.

## Appendix

Retain the existing supporting slides after the main closing:

- Creative showcases.
- Additional visual and computational examples.
- Self-contained execution architecture.
- On-demand GPU details.
- Historical performance benchmarks, including their qualifications.
- Detailed agent roles and coordination.
- Detailed pricing mechanics.

Add market-sizing evidence or other diligence material when researched. Do not invent numbers to fill a template.

## Presentation constraints

- Zen Dots only for small top labels and the cover company name; main headings use Space Grotesk and body text uses Inter.
- Orange emphasizes selected words rather than alternating entire lines.
- No slide footers. Keep material evidence qualifications near relevant claims or in supporting notes, as appropriate.
- Keep each slide focused; avoid repeating the domain examples before the market-opportunity slide.
- Distinguish working today, built but not launched, and future potential.
- Preserve the provocative founder language without turning aspirations into measured results.

## Follow-up after the deck

Update the signup/setup experience on 67idea.com to expose the Claude connection link in the appropriate post-account setup flow. This is deferred until the deck work is complete; the link is setup, not signup.
