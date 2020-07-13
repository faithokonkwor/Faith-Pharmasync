const { stringify } = require('csv-stringify/sync');
const asyncHandler = require('../utils/asyncHandler');
const reports = require('../services/reportService');
exports.dashboard = asyncHandler(async (_req, res) => res.json(await reports.dashboard()));
exports.analytics = asyncHandler(async (_req, res) => res.json({ monthlySales: await reports.monthlySales(), topMedicines: await reports.topMedicines(), inventoryValuation: await reports.inventoryValuation() }));
exports.exportCsv = asyncHandler(async (_req, res) => {
  const rows = await reports.monthlySales();
  res.header('Content-Type', 'text/csv');
  res.attachment('monthly-sales.csv');
  res.send(stringify(rows, { header: true }));
});
