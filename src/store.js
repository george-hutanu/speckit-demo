import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

function getDataDir() {
  return process.env.TASKR_DATA_DIR || join(homedir(), '.taskr');
}

function getDataFile() {
  return join(getDataDir(), 'tasks.json');
}

function ensureDataDir() {
  const dir = getDataDir();
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

const EMPTY_STORE = { version: 1, nextId: 1, tasks: [] };

export function loadTasks() {
  const file = getDataFile();
  if (!existsSync(file)) {
    return { ...EMPTY_STORE, tasks: [] };
  }
  const raw = readFileSync(file, 'utf-8');
  try {
    const data = JSON.parse(raw);
    return data;
  } catch {
    const msg = `Error: Data file is corrupted: ${file}`;
    process.stderr.write(msg + '\n');
    process.exit(1);
  }
}

export function saveTasks(store) {
  ensureDataDir();
  const file = getDataFile();
  writeFileSync(file, JSON.stringify(store, null, 2) + '\n', 'utf-8');
}

export function addTask(description) {
  const store = loadTasks();
  const task = {
    id: store.nextId,
    description,
    status: 'pending',
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
  store.tasks.push(task);
  store.nextId++;
  saveTasks(store);
  return task;
}

export function findTask(id) {
  const store = loadTasks();
  return { store, task: store.tasks.find(t => t.id === id) };
}

export function completeTask(id) {
  const { store, task } = findTask(id);
  if (!task) return { error: 'not_found' };
  if (task.status === 'done') return { error: 'already_completed' };
  task.status = 'done';
  task.completedAt = new Date().toISOString();
  saveTasks(store);
  return { task };
}

export function deleteTask(id) {
  const { store, task } = findTask(id);
  if (!task) return { error: 'not_found' };
  store.tasks = store.tasks.filter(t => t.id !== id);
  saveTasks(store);
  return { task };
}
