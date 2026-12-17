# Handoff Digest for Jira

A Forge app for Codegeist 2026 (Apps for Software Teams). It adds an issue panel to the Jira
issue view that turns the issue into a documented handoff note: where it stands, who owns it,
what is still open, and the first next step. The same engine is also exposed as an issue action,
a Rovo agent and an MCP tool. No model writes the note; the rules are deterministic and unit
tested.

Demo video: https://youtu.be/DN_hIH0Efuw

## What is in here

- `manifest.yml`: five modules (`jira:issuePanel`, `jira:issueAction`, `action`, `rovo:agent`, `rovo:mcp`); scopes `read:jira-work`, `read:jira-user`, `read:graph:user:atlassian`, `read:graph:issue:jira`.
- `src/index.js`: the panel resolver. Reads the issue through the Jira REST API as the app.
- `src/action.js`: the `handoff-generate` action, shared by the Rovo agent and the MCP tool.
- `src/handoff.js`: `normalizeIssue` and `buildNote`, the deterministic rules.
- `src/render-en.js`: turns the note into the English text the action returns.
- `src/twg.js`: the Teamwork Graph context (curated queries, `requestTeamworkGraph`).
- `src/frontend/`: the Custom UI panel (six languages, Arabic and Urdu right to left).
- `static/app/`: the built panel (`npm run build` regenerates `main.js`).
- `test/run.js`: 9 checks (`npm test`).
- `demo/`: a local harness that runs the same panel code in a plain browser with a sample
  issue, used to record the demo video. Not part of the deployed app.

## Run it

```
npm install
npm test
npm run build
forge deploy -e production
forge install --upgrade -e production --site <your-site> --product Jira
```


### Modules in this app (v3)

| Module | What it does |
|---|---|
| `jira:issuePanel` | The Handoff Digest panel on an issue. |
| `action` (`handoff-generate`) | Builds the note for an issue key; used by the Rovo agent and the MCP tool. |
| `rovo:agent` | "Handoff Digest" agent: ask it for a handoff note for an issue key. |
| `rovo:mcp` | Exposes the same action as an MCP tool. |

The panel, the agent and the MCP tool all call the same deterministic engine (`src/handoff.js`), so they cannot disagree.

### Teamwork Graph context

`src/twg.js` runs two curated queries for the assignee (`atlassianUserWorkItems` for the last 30 days and `atlassianUserGoalsAndProjects`) through `requestTeamworkGraph`. Scopes: `read:graph:user:atlassian`, `read:graph:issue:jira`. Missing scopes do not raise an error: the graph simply returns nothing, and the panel says so instead of showing an empty section.

### Seeing the panel (important)

Jira does not place an issue panel on an issue by itself. After installing the app:

1. Open any issue.
2. Open the apps menu in the issue view (the Handoff Digest icon in the issue actions, or the
   more-actions **...** menu then **Apps**).
3. Choose **Handoff Digest** to add it to this issue. The panel is added above the Activity
   section.

Jira administrators can also use **Show for all work items** in the panel menu so every issue
gets the panel without a per-issue click.

## Note

This app only reads. It writes nothing to Jira and sends nothing anywhere.
