# Handoff Digest — demo video script (English, under 5 minutes)

Voice: generated English narration. Screen recording of the live app on one-atlas-awdl.atlassian.net.

**0:00–0:22 — The problem**
> Work changes hands constantly. Someone goes on leave, a sprint rolls over, an issue is reassigned. The next person opens the issue and has to rebuild the state from comments. That is where handoffs fail: quietly, and with no record of what was missing.

**0:22–0:45 — What this is**
> Handoff Digest is a Forge app for Jira. It turns an issue into a documented handoff note, computed from the issue's own fields, and then adds the piece of context that usually decides whether a handoff is realistic: how much other work the assignee is already carrying.

**0:45–2:00 — The panel**
> Here is an issue in Jira. I open the apps menu and add Handoff Digest to it. The panel reads the issue and gives me three things: where it stands, what is still open, and the single next step. Every line comes from a field. Where the issue has nothing, it says "not recorded" instead of guessing. I can copy the note, or download it as Markdown. The note is also available in Arabic, French, Spanish, Turkish and Urdu, and right-to-left languages render right-to-left.

**2:00–2:45 — Teamwork Graph**
> The second half of the panel is the part that needs the graph. For this issue's assignee, the app runs two curated Teamwork Graph queries: their assigned work items from the last thirty days, and the goals and projects the graph connects them to. So the reader sees "this person is carrying eleven other items" before they hand over more work. This is live graph data, not a hardcoded demo.

**2:45–3:30 — Rovo agent and MCP**
> The same computation is exposed two more ways. The app ships a Rovo agent: I can ask it to build a handoff note for an issue key, and it calls the app's action. And the same action is exposed as an MCP tool, so any MCP-compatible agent can request a handoff note without a browser. The panel, the agent and the MCP tool call one function, so they cannot disagree.

**3:30–4:15 — How it is built**
> The app is a Forge app with a Jira issue panel, a resolver function, and a second function behind both the Rovo agent action and the MCP tool. It reads Jira through the app and user APIs with the minimum scopes, and it reads Teamwork Graph through requestTeamworkGraph with per-object scopes. The note itself is produced by a deterministic rule engine with tests; no language model writes it.

**4:15–4:40 — Why it matters**
> Handoffs fail when the context that matters is visible in the data and invisible in the conversation. A missing owner, an unrecorded due date, a blocker nobody noticed, an overloaded assignee. Handoff Digest puts that on the issue, at the moment work changes hands, without asking anyone to write a status update.

**Recording checklist**
- Add the panel to the issue before recording (Apps menu in the issue view, or "Show for all work items").
- Show one issue with real gaps (no due date, open subtask) so the "not recorded" behaviour is visible.
- Keep cursor movement slow; the note must be readable on screen.
- Upload to YouTube as public; keep under 5 minutes.
