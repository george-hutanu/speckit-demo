import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const CLI = join(import.meta.dirname, '..', 'bin', 'taskr.js');
let tempDir;

function taskr(args, opts = {}) {
  try {
    const result = execFileSync('node', [CLI, ...args], {
      env: { ...process.env, TASKR_DATA_DIR: tempDir },
      encoding: 'utf-8',
      ...opts,
    });
    return { stdout: result.trim(), exitCode: 0 };
  } catch (err) {
    return {
      stdout: (err.stdout || '').trim(),
      stderr: (err.stderr || '').trim(),
      exitCode: err.status,
    };
  }
}

beforeEach(() => {
  tempDir = mkdtempSync(join(tmpdir(), 'taskr-cmd-'));
});

afterEach(() => {
  rmSync(tempDir, { recursive: true, force: true });
});

describe('taskr add', () => {
  it('adds a task and prints confirmation', () => {
    const { stdout } = taskr(['add', 'Buy groceries']);
    assert.match(stdout, /Added task #1: "Buy groceries"/);
  });

  it('rejects empty description', () => {
    const { stderr, exitCode } = taskr(['add']);
    assert.equal(exitCode, 1);
    assert.match(stderr, /Task description cannot be empty/);
  });
});

describe('taskr list', () => {
  it('shows "No tasks found." when empty', () => {
    const { stdout } = taskr(['list']);
    assert.equal(stdout, 'No tasks found.');
  });

  it('lists added tasks in a table', () => {
    taskr(['add', 'Task one']);
    taskr(['add', 'Task two']);
    const { stdout } = taskr(['list']);
    assert.ok(stdout.includes('Task one'));
    assert.ok(stdout.includes('Task two'));
    assert.ok(stdout.includes('pending'));
  });

  it('outputs valid JSON with --json flag', () => {
    taskr(['add', 'JSON test']);
    const { stdout } = taskr(['list', '--json']);
    const parsed = JSON.parse(stdout);
    assert.equal(Array.isArray(parsed), true);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].description, 'JSON test');
  });

  it('outputs empty JSON array with --json and no tasks', () => {
    const { stdout } = taskr(['list', '--json']);
    const parsed = JSON.parse(stdout);
    assert.deepStrictEqual(parsed, []);
  });
});

describe('taskr complete', () => {
  it('marks a task as done', () => {
    taskr(['add', 'To complete']);
    const { stdout } = taskr(['complete', '1']);
    assert.match(stdout, /Completed task #1/);

    const { stdout: listOut } = taskr(['list']);
    assert.ok(listOut.includes('done'));
  });

  it('errors on non-existent task', () => {
    const { stderr, exitCode } = taskr(['complete', '99']);
    assert.equal(exitCode, 1);
    assert.match(stderr, /Task #99 not found/);
  });

  it('errors on already completed task', () => {
    taskr(['add', 'Done task']);
    taskr(['complete', '1']);
    const { stderr, exitCode } = taskr(['complete', '1']);
    assert.equal(exitCode, 1);
    assert.match(stderr, /already completed/);
  });
});

describe('taskr delete', () => {
  it('deletes a task', () => {
    taskr(['add', 'To delete']);
    const { stdout } = taskr(['delete', '1']);
    assert.match(stdout, /Deleted task #1/);

    const { stdout: listOut } = taskr(['list']);
    assert.equal(listOut, 'No tasks found.');
  });

  it('errors on non-existent task', () => {
    const { stderr, exitCode } = taskr(['delete', '99']);
    assert.equal(exitCode, 1);
    assert.match(stderr, /Task #99 not found/);
  });
});

describe('taskr help', () => {
  it('shows help with no arguments', () => {
    const { stdout } = taskr([]);
    assert.ok(stdout.includes('taskr - A simple CLI task manager'));
  });

  it('shows help with --help flag', () => {
    const { stdout } = taskr(['--help']);
    assert.ok(stdout.includes('Commands:'));
  });

  it('errors on unknown command', () => {
    const { stderr, exitCode } = taskr(['unknown']);
    assert.equal(exitCode, 1);
    assert.match(stderr, /Unknown command/);
  });
});
