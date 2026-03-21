import { loadTasks } from '../store.js';
import { formatTaskTable } from '../format.js';

export function run(args) {
  const jsonMode = args.includes('--json');
  const store = loadTasks();

  if (jsonMode) {
    console.log(JSON.stringify(store.tasks));
  } else {
    console.log(formatTaskTable(store.tasks));
  }
}
