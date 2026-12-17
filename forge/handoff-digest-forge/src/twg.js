'use strict';

// Teamwork Graph context: what else the assignee is carrying.
// Uses curated queries only (raw Cypher is closed to new apps).

const api = require('@forge/api').default;

const WORK_ITEMS_QUERY = `query handoffDigestUserWork($userId: ID!) {
  atlassianUserWorkItems(userId: $userId, roles: [ASSIGNED], since: "P30D") {
    edges {
      node {
        ... on JiraWorkItem { id title }
      }
    }
  }
}`;

const GOALS_QUERY = `query handoffDigestUserGoals($userId: ID!) {
  atlassianUserGoalsAndProjects(userId: $userId) {
    edges {
      node {
        ... on AtlassianGoal { id }
        ... on AtlassianProject { id }
      }
    }
  }
}`;

function userAri(accountId) {
  return `ari:cloud:identity::user/${accountId}`;
}

function edgesOf(result, field) {
  const data = result && result.data;
  const conn = data && data[field];
  return (conn && Array.isArray(conn.edges)) ? conn.edges : null;
}

async function contextFor(accountId, currentIssueKey) {
  if (!accountId) {
    return { available: false, reason: 'The issue has no assignee, so there is no graph context to load.' };
  }
  const userId = userAri(accountId);
  const out = {
    available: true,
    accountId,
    workItemCount: null,
    workItems: [],
    goalCount: null,
    errors: [],
  };

  try {
    const res = await api.asUser().requestTeamworkGraph(WORK_ITEMS_QUERY, { userId });
    if (res && Array.isArray(res.errors) && res.errors.length) {
      out.errors.push(String(res.errors[0].message || 'work items query failed'));
    }
    const edges = edgesOf(res, 'atlassianUserWorkItems');
    if (edges) {
      const nodes = edges.map((e) => (e && e.node) || {}).filter((n) => n && n.id);
      out.workItemCount = nodes.length;
      out.workItems = nodes
        .map((n) => ({ id: String(n.id), title: String(n.title || '') }))
        .filter((n) => !currentIssueKey || n.title.indexOf(currentIssueKey) !== 0)
        .slice(0, 5);
    }
  } catch (err) {
    out.errors.push((err && err.message) || 'work items query threw');
  }

  try {
    const res = await api.asUser().requestTeamworkGraph(GOALS_QUERY, { userId });
    if (res && Array.isArray(res.errors) && res.errors.length) {
      out.errors.push(String(res.errors[0].message || 'goals query failed'));
    }
    const edges = edgesOf(res, 'atlassianUserGoalsAndProjects');
    if (edges) out.goalCount = edges.length;
  } catch (err) {
    out.errors.push((err && err.message) || 'goals query threw');
  }

  if (out.workItemCount === null && out.goalCount === null) {
    out.available = false;
    out.reason = 'Teamwork Graph returned no readable data for this user.';
  }
  return out;
}

module.exports = { contextFor, userAri, WORK_ITEMS_QUERY, GOALS_QUERY };
