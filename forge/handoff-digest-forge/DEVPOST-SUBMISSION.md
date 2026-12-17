# Handoff Digest for Jira — submission text (v3, Codegeist 2026)

**Category:** Apps for Software Teams
**Bonus prizes targeted:** Best Agents (Rovo/Assignable agents), Best app with Atlassian MCP, Best apps with Teamwork Graph integration, Best Marketplace published app

## Short description (Devpost tagline)
Handoff Digest turns a Jira issue into a documented handoff note, and shows what else the assignee is carrying, straight from the Teamwork Graph.

## What it does
Work changes hands constantly: someone goes on leave, a sprint rolls over, an issue is reassigned. The next person opens the issue and has to reconstruct the state by reading comments. Handoff Digest builds that state for them.

From the issue panel, or from the **Handoff Digest** entry in the issue's apps menu, it produces a handoff note from the issue's own fields:

- where the issue stands, and how long since it last moved
- what is still open: unfinished subtasks, blocking links, missing fields
- the single next step, chosen by explicit rules (no owner, overdue, blocked, unfinished subtask, missing description, waiting on review, or continue)

Every line comes from a field. A field the issue does not carry is reported as "not recorded" rather than guessed. The note can be copied or downloaded as Markdown, in English, Arabic, French, Spanish, Turkish or Urdu (Arabic and Urdu render right-to-left).

The panel also adds a second, harder-won piece of context: **what else the assignee is carrying**. Using the Teamwork Graph curated queries (`atlassianUserWorkItems` for the last 30 days, plus goals and projects connected to the person), it tells the reader how many other assigned work items the assignee has in flight and which goals the graph links them to. That is the context that decides whether a handoff is realistic.

## How it meets the technology requirement
- A **Forge app** with a Jira issue panel and a Jira issue action (Custom UI), a resolver function, and a second function that serves both a **Rovo agent action** and an **MCP tool**.
- **Teamwork Graph API** through `requestTeamworkGraph` with curated queries and per-object scopes (`read:graph:user:atlassian`, `read:graph:issue:jira`).
- **Rovo agent**: `rovo:agent` module ("Handoff Digest") whose prompt requires it to call the app's `handoff-generate` action and to report the computed note without inventing fields.
- **MCP**: `rovo:mcp` module exposing the same action as a tool, so the handoff can be requested from Rovo Studio agents or any MCP-compatible client.
- Jira REST through `api.asUser()` / `api.asApp()` with the minimum scopes.

The deterministic engine is shared by all three surfaces: the panel, the agent and the MCP tool compute from the same `buildNote()` function, so they cannot disagree.

## Why it matters
Handoffs fail quietly. A missing owner, an unrecorded due date, a blocker nobody noticed, or an assignee with eleven other things in flight are all visible in the data and invisible in the conversation. Handoff Digest makes them visible at the moment work changes hands, without asking anyone to write a status update.

## Built with
Forge (Node.js runtime), Custom UI, `@forge/api`, `@forge/bridge`, `@forge/resolver`, Teamwork Graph curated queries, Rovo agent and MCP modules. No external service, no data leaves Atlassian.

## AI disclosure
The app itself calls no language model. The handoff note is produced by fixed rules over Jira fields and Teamwork Graph data, and the Rovo agent only narrates the result of that computation. The app's code, tests, this text and the demo video's narration were produced with AI assistance (Claude, OpenAI Codex and ChatGPT) and reviewed by the developer.

## Links
- Repository: https://github.com/maarefa-show/handoff-digest
- Install link: in the project's Links section
