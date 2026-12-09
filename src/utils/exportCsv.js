const escapeCsvValue = (value) => {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

/**
 * Exports tabular data to a downloadable CSV file using browser Blob APIs.
 *
 * @param {string} filename - Output file name (`.csv` is appended if missing).
 * @param {string[]} headers - Column header labels.
 * @param {Array<Array<unknown>|Record<string, unknown>>} rows - Row values matching `headers`.
 */
export const exportToCsv = (filename, headers, rows) => {
  if (!Array.isArray(headers) || !Array.isArray(rows)) return;

  const safeFilename =
    filename && String(filename).trim()
      ? String(filename).trim().endsWith('.csv')
        ? String(filename).trim()
        : `${String(filename).trim()}.csv`
      : 'export.csv';

  const headerLine = headers.map(escapeCsvValue).join(',');
  const rowLines = rows.map((row) => {
    const cells = Array.isArray(row)
      ? row
      : headers.map((header) => (row && typeof row === 'object' ? row[header] : ''));
    return cells.map(escapeCsvValue).join(',');
  });

  const csvContent = `\uFEFF${[headerLine, ...rowLines].join('\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = safeFilename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export default exportToCsv;
