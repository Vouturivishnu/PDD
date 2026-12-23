import ExcelJS from 'exceljs';
import fs from 'node:fs';
import path from 'node:path';

const workbook = new ExcelJS.Workbook();
workbook.creator = 'SmartQueue Automated Testing';
workbook.subject = 'Automated test execution results';
workbook.created = new Date();

const sheets = [
  ['Executive Summary', ['Suite', 'Status', 'Total', 'Passed', 'Failed', 'Notes']],
  ['Selenium Web', ['Test Case', 'Status', 'Duration (ms)', 'Error / Notes']],
  ['Appium Android', ['Test Case', 'Status', 'Duration (ms)', 'Error / Notes']],
  ['Load Testing', ['Metric', 'Value', 'Threshold', 'Status']],
  ['Known Issues', ['ID', 'Description', 'Severity', 'Owner', 'Status']]
];

for (const [name, headers] of sheets) {
  const ws = workbook.addWorksheet(name);
  ws.addRow(headers);
  ws.getRow(1).font = { bold: true };
  ws.views = [{ state: 'frozen', ySplit: 1 }];
  ws.columns = headers.map(h => ({ header: h, key: h, width: Math.max(18, h.length + 4) }));
}

const summary = workbook.getWorksheet('Executive Summary');
summary.addRow(['Selenium Web', 'NOT RUN', 0, 0, 0, 'Populate after executing Selenium tests']);
summary.addRow(['Appium Android', 'NOT RUN', 0, 0, 0, 'Populate after executing Appium tests']);
summary.addRow(['Load Testing', 'NOT RUN', 0, 0, 0, 'Populate after executing k6 tests']);

const out = path.resolve('SmartQueue_Test_Analysis.xlsx');
await workbook.xlsx.writeFile(out);
console.log(`Created ${out}. This is an empty execution template, not a test result.`);
