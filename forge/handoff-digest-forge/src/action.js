'use strict';

// Rovo agent action + MCP tool: build the handoff note for an issue key.
// The note is computed by the same deterministic rules the panel uses.

const api = require('@forge/api').default;
const { route } = require('@forge/api');
const { normalizeIssue, buildNote } = require('./handoff');
const { renderNote } = require('./render-en');
const { contextFor } = require('./twg');

const FIELDS = [
  'summary', 'status', 'assignee', 'reporter', 'description', 'labels', 'duedate',
  'priority', 'issuelinks', 'subtasks', 'created', 'updated', 'comment', 'parent',
  'components', 'fixVersions', 'timeestimate', 'timespent', 'customfield_10016',
].join(',');

const KEY_RE = /^[A-Z][A-Z0-9_]{0,19}-\d{1,7}$/;

async function readIssue(issueKey) {
  const res = await api
    .asUser()
    .requestJira(route`/rest/api/3/issue/${issueKey}?fields=${FIELDS}`, {
      headers: { Accept: 'application/json' },
    });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Jira returned ${res.status} for ${issueKey}${body ? `: ${body.slice(0, 160)}` : ''}`);
  }
  return res.json();
}

exports.handler = async (req) => {
  const payload = (req && req.payload) || {};
  const issueKey = String(payload.issueKey || '').trim().toUpperCase();

  if (!KEY_RE.test(issueKey)) {
    return {
      ok: false,
      error: 'issueKey must be a Jira issue key such as SHIP-12.',
    };
  }

  try {
    const raw = await readIssue(issueKey);
    const facts = normalizeIssue(raw);
    const note = buildNote(facts);
    const assigneeAccountId = (raw.fields && raw.fields.assignee && raw.fields.assignee.accountId) || null;
    const context = await contextFor(assigneeAccountId, issueKey);

    const lines = [renderNote(note)];
    if (context.available && context.workItemCount !== null) {
      const others = Math.max(0, context.workItemCount);
      lines.push('');
      lines.push(`Context from Teamwork Graph: the assignee is carrying ${others} other assigned work item(s) updated in the last 30 days.`);
      if (context.workItems.length) {
        lines.push(`Most recent: ${context.workItems.map((w) => w.title).filter(Boolean).join('; ')}`);
      }
      if (context.goalCount !== null) {
        lines.push(`Goals and projects connected to this person: ${context.goalCount}.`);
      }
    }

    return {
      ok: true,
      issueKey,
      note: lines.join('\n'),
      facts: {
        status: note.statusName,
        assignee: note.assignee,
        openSubtasks: note.openSubtasks,
        blockers: note.blockers,
        missing: note.missing,
        nextStep: note.next.code,
      },
      context,
    };
  } catch (err) {
    return { ok: false, error: (err && err.message) || 'Could not build the handoff note.' };
  }
};
