import { addTask } from '../store.js';

export function run(args) {
  const description = args.join(' ').trim();

  if (!description) {
    process.stderr.write('Error: Task description cannot be empty.\n');
    process.exit(1);
  }

  const task = addTask(description);
  console.log(`Added task #${task.id}: "${task.description}"`);
}
