const MAIN_HELP = `taskr - A simple CLI task manager

Usage:
  taskr <command> [options]

Commands:
  add <description>    Add a new task
  list [--json]        List all tasks
  complete <id>        Mark a task as done
  delete <id>          Delete a task
  help                 Show this help message

Options:
  --help               Show help for a command

Environment:
  TASKR_DATA_DIR       Custom data directory (default: ~/.taskr)`;

const COMMAND_HELP = {
  add: `taskr add <description>

Add a new task with the given description.

Example:
  taskr add "Fix the login bug"`,

  list: `taskr list [--json]

List all tasks. Use --json for machine-readable output.

Examples:
  taskr list
  taskr list --json`,

  complete: `taskr complete <id>

Mark a task as done by its ID.

Example:
  taskr complete 1`,

  delete: `taskr delete <id>

Permanently remove a task by its ID.

Example:
  taskr delete 1`,
};

export function showHelp(command) {
  if (command && COMMAND_HELP[command]) {
    console.log(COMMAND_HELP[command]);
  } else {
    console.log(MAIN_HELP);
  }
}
