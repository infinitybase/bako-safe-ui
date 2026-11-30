function downloadJson(filename: string, data: any) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_-]/g, '')
    .replace(/(\.json)?$/, '.json');
  link.click();

  // Revoking synchronously can cancel the download before it starts (Safari).
  const url = link.href;
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export { downloadJson };
