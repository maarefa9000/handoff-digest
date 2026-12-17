'use strict';

// English plain-text rendering of the structured note produced by buildNote().
// Used by the Rovo agent action and the MCP tool, so the agent and the panel
// speak from exactly the same computed facts.

const NEXT = {
  done: () => 'Nothing outstanding: the issue is in a done status.',
  assignOwner: () => 'Assign an owner: the issue has no assignee, so nobody owns the next step.',
  overdue: (a) => `The due date passed ${a.days} day(s) ago (${a.date}); decide whether to re-plan it.`,
  unblock: (a) => `Unblock: this issue is blocked by ${a.keys}.`,
  subtask: (a) => `Finish the open subtask ${a.key} (${a.summary}) first.`,
  describe: () => 'Write the description: the issue has no description, so the next person has no brief.',
  review: () => 'Get it reviewed: the issue is in a review or verification status.',
  continue: (a) => (a.author ? `Continue from the last comment by ${a.author}.` : 'Continue the work: the issue has no blocking gaps.'),
};

function renderNote(note) {
  const lines = [];
  lines.push(`Handoff note for ${note.key}: ${note.summary}`);
  lines.push('');
  lines.push(`Status: ${note.statusName || 'not recorded'}`);
  lines.push(`Assignee: ${note.assignee || 'not assigned'}`);
  lines.push(`Reporter: ${note.reporter || 'not recorded'}`);
  lines.push(`Priority: ${note.priority || 'not recorded'}`);
  lines.push(`Due date: ${note.dueDate || 'not recorded'}${note.overdueDays > 0 ? ` (${note.overdueDays} day(s) overdue)` : ''}`);
  lines.push(`Last updated: ${note.updatedDays === null ? 'not recorded' : `${note.updatedDays} day(s) ago`}`);
  if (note.parent) lines.push(`Parent: ${note.parent}`);
  lines.push('');

  lines.push('Still open:');
  if (note.openSubtasks.length) lines.push(`- Open subtasks: ${note.openSubtasks.join(', ')}`);
  if (note.blockers.length) lines.push(`- Blocked by: ${note.blockers.join(', ')}`);
  if (note.openLinks.length) lines.push(`- Linked and not done: ${note.openLinks.join(', ')}`);
  if (note.missing.length) lines.push(`- Missing fields: ${note.missing.join(', ')}`);
  if (!note.openSubtasks.length && !note.blockers.length && !note.openLinks.length && !note.missing.length) {
    lines.push('- Nothing recorded as open.');
  }
  lines.push('');

  lines.push(`Comments recorded: ${note.commentCount}`);
  lines.push(`Next step: ${(NEXT[note.next.code] || (() => 'Not determined.'))(note.next.args || {})}`);
  return lines.join('\n');
}

module.exports = { renderNote };
