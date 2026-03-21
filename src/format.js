export function formatTaskTable(tasks) {
  if (tasks.length === 0) {
    return 'No tasks found.';
  }

  const headers = ['ID', 'Description', 'Status', 'Created'];
  const rows = tasks.map(t => [
    String(t.id),
    t.description,
    t.status,
    t.createdAt.slice(0, 10),
  ]);

  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map(r => r[i].length))
  );

  const pad = (str, width) => str + ' '.repeat(width - str.length);
  const line = (cols) => cols.map((c, i) => pad(c, colWidths[i])).join('  ');

  return [line(headers), ...rows.map(r => line(r))].join('\n');
}
