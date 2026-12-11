export function csvRow(values: unknown[]) {
  return values.map(value => {
    let cell = value == null ? '' : String(value);
    if (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(cell)) cell = "'" + cell;
    return '"' + cell.replaceAll('"', '""') + '"';
  }).join(',') + '\r\n';
}
