# Handoff Digest for Jira

A Forge app that turns a Jira issue into a documented handoff note: where it stands, who owns it, what is still open, and the first next step. No model writes the note. The rules are deterministic and unit tested, so the same issue always produces the same note.

Built for **Codegeist 2026 (Apps for Software Teams)**.

- Demo video (2:04): https://youtu.be/DN_hIH0Efuw
- Devpost entry: https://devpost.com/software/handoff-digest-for-jira

## What it does

Open an issue and the panel reads it through the Jira REST API, then renders:

- **Status** — the issue's current state and who owns it.
- **Still open** — the blocker, the open subtasks, and anything overdue.
- **Next step** — the first action the next person should take.
- **Not recorded** — fields that are missing, named as missing instead of guessed.
- **Context from Teamwork Graph** — how much other work the assignee is already carrying.

The note is available in six languages: English, Arabic, French, Spanish, Turkish and Urdu (Arabic and Urdu render right to left).

## Surfaces

The app exposes the same engine through four surfaces, so they cannot disagree:

| Module | What it does |
|---|---|
| `jira:issuePanel` | The Handoff Digest panel on an issue. |
| `jira:issueAction` | Opens the note from the issue's apps menu. |
| `action` (`handoff-generate`) | Builds the note for an issue key. Used by the Rovo agent and the MCP tool. |
| `rovo:agent` | "Handoff Digest" agent: ask it for a handoff note for an issue key. |
| `rovo:mcp` | Exposes the same action as an MCP tool, for any MCP-compatible client. |

Jira does not place an issue panel on an issue by itself. After installing the app, open the issue's apps menu (the **...** more-actions menu, then **Apps**) and choose **Handoff Digest**, or use **Show for all work items** in the panel menu to add it everywhere.

## Teamwork Graph context

`forge/handoff-digest-forge/src/twg.js` runs two curated queries for the issue's assignee through `requestTeamworkGraph`: `atlassianUserWorkItems` (work items assigned in the last 30 days) and `atlassianUserGoalsAndProjects`. The panel shows the count, and when the graph returns nothing for that user it says so instead of showing an empty section. Scopes: `read:graph:user:atlassian`, `read:graph:issue:jira`.

## Build and deploy

```
cd forge/handoff-digest-forge
npm install
npm test          # 9 checks
npm run build     # rebuilds static/app/main.js from src/frontend
forge deploy -e production
forge install --upgrade -e production --site <your-site> --product Jira
```

Scopes requested: `read:jira-work`, `read:jira-user`, `read:graph:user:atlassian`, `read:graph:issue:jira`. The app only reads. It writes nothing to Jira and sends nothing anywhere.

## The browser prototype

The repository root also holds the earlier standalone version: `index.html`, `script.js`, `site.js` and `i18n.js` run the same deterministic rules as a static page, with no Jira account needed. It is what the app grew out of, and it is still useful for trying the note without installing anything.

## Layout

- `forge/handoff-digest-forge/` — the Forge app. `manifest.yml`, `src/`, `static/app/`, `test/run.js`.
- `forge/handoff-digest-forge/README.md` — module reference, Teamwork Graph notes, demo script.
- `forge/handoff-digest-forge/VIDEO-SCRIPT.md` — how the demo video was recorded.
- Root files — the browser prototype and its assets.

## License

MIT — see [LICENSE](LICENSE).
