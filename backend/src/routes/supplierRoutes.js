const router = require('express').Router();
const ctrl = require('../controllers/supplierController');
const { protect, authorize } = require('../middlewares/authMiddleware');
router.use(protect);
router.get('/', ctrl.list);
router.post('/', authorize('Admin', 'Inventory Manager'), ctrl.create);
router.put('/:id', authorize('Admin', 'Inventory Manager'), ctrl.update);
router.delete('/:id', authorize('Admin'), ctrl.remove);
module.exports = router;
