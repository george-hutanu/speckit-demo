#!/usr/bin/env node

import { showHelp } from '../src/help.js';

const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'help' || command === '--help') {
  showHelp();
  process.exit(0);
}

if (args.includes('--help') && command !== 'list') {
  showHelp(command);
  process.exit(0);
}

switch (command) {
  case 'add': {
    const { run } = await import('../src/commands/add.js');
    run(args.slice(1));
    break;
  }
  case 'list': {
    const { run } = await import('../src/commands/list.js');
    run(args.slice(1));
    break;
  }
  case 'complete': {
    const { run } = await import('../src/commands/complete.js');
    run(args.slice(1));
    break;
  }
  case 'delete': {
    const { run } = await import('../src/commands/delete.js');
    run(args.slice(1));
    break;
  }
  default:
    process.stderr.write(`Error: Unknown command "${command}". Run "taskr help" for usage.\n`);
    process.exit(1);
}
