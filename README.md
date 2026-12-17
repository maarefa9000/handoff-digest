# Handoff Digest

A Jira issue export in, a handoff note out. Runs in the browser; the note is built by fixed rules, in English, Arabic, French, Spanish, Turkish or Urdu (Arabic and Urdu RTL).

## License

MIT — see [LICENSE](LICENSE).

## The Jira app (Codegeist 2026 entry)

`forge/handoff-digest-forge/` is a Forge app that puts the handoff note on the Jira issue itself, with three surfaces:

- a **Jira issue panel** and an **issue action** that render the note,
- a **Rovo agent** (`rovo:agent`) that answers "build a handoff note for SHIP-12",
- an **MCP tool** (`rovo:mcp`) that exposes the same action to any MCP-compatible client.

The panel also adds the assignee's context from the **Teamwork Graph** (assigned work items in the last 30 days, plus goals and projects), so a handoff shows how much other work the person is already carrying. All three surfaces call the same deterministic engine, so they cannot disagree.

Setup, modules and the demo script are documented in [`forge/handoff-digest-forge/README.md`](forge/handoff-digest-forge/README.md) and [`VIDEO-SCRIPT.md`](forge/handoff-digest-forge/VIDEO-SCRIPT.md).
