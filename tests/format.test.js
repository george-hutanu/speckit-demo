import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatTaskTable } from '../src/format.js';

describe('formatTaskTable', () => {
  it('returns "No tasks found." for empty array', () => {
    assert.equal(formatTaskTable([]), 'No tasks found.');
  });

  it('formats a single task as a table', () => {
    const tasks = [{
      id: 1,
      description: 'Test task',
      status: 'pending',
      createdAt: '2026-03-22T10:00:00.000Z',
      completedAt: null,
    }];

    const output = formatTaskTable(tasks);
    assert.ok(output.includes('ID'));
    assert.ok(output.includes('Description'));
    assert.ok(output.includes('Test task'));
    assert.ok(output.includes('pending'));
    assert.ok(output.includes('2026-03-22'));
  });

  it('formats multiple tasks with aligned columns', () => {
    const tasks = [
      { id: 1, description: 'Short', status: 'pending', createdAt: '2026-03-22T10:00:00.000Z', completedAt: null },
      { id: 2, description: 'A longer task description', status: 'done', createdAt: '2026-03-21T10:00:00.000Z', completedAt: '2026-03-22T10:00:00.000Z' },
    ];

    const output = formatTaskTable(tasks);
    const lines = output.split('\n');
    assert.equal(lines.length, 3); // header + 2 rows
  });
});
