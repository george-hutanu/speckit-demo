import { completeTask } from '../store.js';

export function run(args) {
  const id = parseInt(args[0], 10);

  if (isNaN(id)) {
    process.stderr.write('Error: Please provide a valid task ID.\n');
    process.exit(1);
  }

  const result = completeTask(id);

  if (result.error === 'not_found') {
    process.stderr.write(`Error: Task #${id} not found.\n`);
    process.exit(1);
  }

  if (result.error === 'already_completed') {
    process.stderr.write(`Error: Task #${id} is already completed.\n`);
    process.exit(1);
  }

  console.log(`Completed task #${id}: "${result.task.description}"`);
}
