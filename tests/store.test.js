import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

let tempDir;

beforeEach(() => {
  tempDir = mkdtempSync(join(tmpdir(), 'taskr-test-'));
  process.env.TASKR_DATA_DIR = tempDir;
});

afterEach(() => {
  rmSync(tempDir, { recursive: true, force: true });
  delete process.env.TASKR_DATA_DIR;
});

async function freshImport() {
  // Dynamic import with cache bust to get fresh module state
  const mod = await import(`../src/store.js?t=${Date.now()}-${Math.random()}`);
  return mod;
}

describe('store', () => {
  it('loadTasks returns empty store when no file exists', async () => {
    const { loadTasks } = await freshImport();
    const store = loadTasks();
    assert.deepStrictEqual(store.tasks, []);
    assert.equal(store.nextId, 1);
  });

  it('addTask creates a task with auto-incrementing ID', async () => {
    const { addTask, loadTasks } = await freshImport();
    const t1 = addTask('First task');
    const t2 = addTask('Second task');

    assert.equal(t1.id, 1);
    assert.equal(t2.id, 2);
    assert.equal(t1.status, 'pending');
    assert.equal(t1.completedAt, null);

    const store = loadTasks();
    assert.equal(store.tasks.length, 2);
    assert.equal(store.nextId, 3);
  });

  it('saveTasks creates data directory if missing', async () => {
    const nestedDir = join(tempDir, 'nested', 'dir');
    process.env.TASKR_DATA_DIR = nestedDir;
    const { addTask } = await freshImport();

    addTask('Test task');

    const data = JSON.parse(readFileSync(join(nestedDir, 'tasks.json'), 'utf-8'));
    assert.equal(data.tasks.length, 1);
  });

  it('completeTask marks task as done', async () => {
    const { addTask, completeTask } = await freshImport();
    addTask('My task');
    const result = completeTask(1);

    assert.equal(result.task.status, 'done');
    assert.ok(result.task.completedAt);
  });

  it('completeTask returns not_found for missing ID', async () => {
    const { completeTask } = await freshImport();
    const result = completeTask(999);
    assert.equal(result.error, 'not_found');
  });

  it('completeTask returns already_completed for done task', async () => {
    const { addTask, completeTask } = await freshImport();
    addTask('My task');
    completeTask(1);
    const result = completeTask(1);
    assert.equal(result.error, 'already_completed');
  });

  it('deleteTask removes task from store', async () => {
    const { addTask, deleteTask, loadTasks } = await freshImport();
    addTask('To delete');
    addTask('To keep');

    const result = deleteTask(1);
    assert.equal(result.task.description, 'To delete');

    const store = loadTasks();
    assert.equal(store.tasks.length, 1);
    assert.equal(store.tasks[0].id, 2);
  });

  it('deleteTask returns not_found for missing ID', async () => {
    const { deleteTask } = await freshImport();
    const result = deleteTask(999);
    assert.equal(result.error, 'not_found');
  });
});
