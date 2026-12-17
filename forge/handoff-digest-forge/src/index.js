'use strict';

const Resolver = require('@forge/resolver').default;
const api = require('@forge/api').default;
const { route } = require('@forge/api');
const { normalizeIssue } = require('./handoff');
const { contextFor } = require('./twg');

const FIELDS = [
  'summary', 'status', 'assignee', 'reporter', 'description', 'labels', 'duedate',
  'priority', 'issuelinks', 'subtasks', 'created', 'updated', 'comment', 'parent',
  'components', 'fixVersions', 'timeestimate', 'timespent', 'customfield_10016',
].join(',');

const resolver = new Resolver();

function issueKeyFrom(req) {
  const context = (req && req.context) || {};
  return context.extension && context.extension.issue && context.extension.issue.key;
}

async function readIssue(issueKey) {
  const res = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}?fields=${FIELDS}`, {
      headers: { Accept: 'application/json' },
    });
  if (!res.ok) {
    throw new Error(`Jira returned ${res.status} for ${issueKey}.`);
  }
  return res.json();
}

resolver.define('getHandoff', async (req) => {
  const issueKey = issueKeyFrom(req);
  if (!issueKey) {
    return { error: 'No issue in context.' };
  }

  try {
    const data = await readIssue(issueKey);
    return {
      issueKey,
      facts: normalizeIssue(data),
      generatedAt: new Date().toISOString(),
    };
  } catch (err) {
    return { error: (err && err.message) || 'Request to Jira failed.' };
  }
});

// Context from Teamwork Graph: what else the assignee is carrying, and which
// goals or projects the graph connects them to.
resolver.define('getContext', async (req) => {
  const issueKey = issueKeyFrom(req);
  if (!issueKey) {
    return { available: false, reason: 'No issue in context.' };
  }

  try {
    const data = await readIssue(issueKey);
    const assignee = data.fields && data.fields.assignee;
    const accountId = assignee && assignee.accountId;
    const context = await contextFor(accountId, issueKey);
    return Object.assign({ assigneeName: (assignee && assignee.displayName) || null }, context);
  } catch (err) {
    return { available: false, reason: (err && err.message) || 'Context request failed.' };
  }
});

exports.handler = resolver.getDefinitions();
