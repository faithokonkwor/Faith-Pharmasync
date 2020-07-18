const router = require('express').Router();
const ctrl = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/authMiddleware');
router.use(protect, authorize('Admin'));
router.get('/', ctrl.list);
router.put('/:id', ctrl.update);
module.exports = router;
