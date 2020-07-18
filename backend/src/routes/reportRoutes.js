const router = require('express').Router();
const ctrl = require('../controllers/reportController');
const { protect, authorize } = require('../middlewares/authMiddleware');
router.use(protect, authorize('Admin', 'Inventory Manager', 'Pharmacist'));
router.get('/dashboard', ctrl.dashboard);
router.get('/analytics', ctrl.analytics);
router.get('/export/monthly-sales.csv', ctrl.exportCsv);
module.exports = router;
