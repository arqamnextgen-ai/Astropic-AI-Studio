import { getDb, saveDb } from './db';

export interface DatasetAnalysisResult {
  id: string;
  name: string;
  rowCount: number;
  columns: string[];
  missingCount: number;
  duplicateCount: number;
  previewRows: Array<Record<string, any>>;
  trainSplitCount: number;
  testSplitCount: number;
}

export function parseAndAnalyzeDataset(name: string, rawContent: string, format: 'csv' | 'json'): DatasetAnalysisResult {
  let records: Array<Record<string, any>> = [];

  if (format === 'json') {
    try {
      const parsed = JSON.parse(rawContent);
      records = Array.isArray(parsed) ? parsed : [parsed];
    } catch (e: any) {
      throw new Error(`JSON parsing failed: ${e.message}`);
    }
  } else {
    // CSV parser
    const lines = rawContent.split(/\r?\n/).filter(line => line.trim().length > 0);
    if (lines.length < 2) {
      throw new Error('CSV must contain a header row and at least one data row.');
    }
    const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim().replace(/^["']|["']$/g, ''));
      const row: Record<string, any> = {};
      headers.forEach((h, idx) => {
        row[h] = cols[idx] !== undefined ? cols[idx] : null;
      });
      records.push(row);
    }
  }

  const columns = records.length > 0 ? Object.keys(records[0]) : [];
  let missingCount = 0;
  const seenRows = new Set<string>();
  let duplicateCount = 0;

  records.forEach(r => {
    const serialized = JSON.stringify(r);
    if (seenRows.has(serialized)) {
      duplicateCount++;
    } else {
      seenRows.add(serialized);
    }

    columns.forEach(col => {
      const val = r[col];
      if (val === null || val === undefined || val === '') {
        missingCount++;
      }
    });
  });

  const trainCount = Math.floor(records.length * 0.8);
  const testCount = records.length - trainCount;

  const datasetId = `ds_${Date.now()}`;
  const result: DatasetAnalysisResult = {
    id: datasetId,
    name,
    rowCount: records.length,
    columns,
    missingCount,
    duplicateCount,
    previewRows: records.slice(0, 10),
    trainSplitCount: trainCount,
    testSplitCount: testCount
  };

  // Persist into db
  const db = getDb();
  db.datasets.push({
    id: datasetId,
    name,
    recordCount: records.length,
    sizeBytes: Buffer.byteLength(rawContent, 'utf-8'),
    columns,
    missingValuesDetected: missingCount,
    duplicatesDetected: duplicateCount,
    createdAt: new Date().toISOString()
  });
  saveDb(db);

  return result;
}
