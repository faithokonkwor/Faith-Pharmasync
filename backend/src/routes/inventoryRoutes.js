const router = require('express').Router();
const ctrl = require('../controllers/inventoryController');
const { protect, authorize } = require('../middlewares/authMiddleware');
router.use(protect);
router.get('/alerts', ctrl.alerts);
router.get('/logs', ctrl.logs);
router.post('/adjust', authorize('Admin', 'Inventory Manager'), ctrl.adjust);
module.exports = router;
