import { deleteTask } from '../store.js';

export function run(args) {
  const id = parseInt(args[0], 10);

  if (isNaN(id)) {
    process.stderr.write('Error: Please provide a valid task ID.\n');
    process.exit(1);
  }

  const result = deleteTask(id);

  if (result.error === 'not_found') {
    process.stderr.write(`Error: Task #${id} not found.\n`);
    process.exit(1);
  }

  console.log(`Deleted task #${id}: "${result.task.description}"`);
}
