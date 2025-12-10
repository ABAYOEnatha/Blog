const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const ctrl = require('../controllers/categoryController');

router.use(authenticate);

router.post('/', requireRole('admin'), ctrl.createCategory);
router.get('/', ctrl.listCategories);
router.put('/:id', requireRole('admin'), ctrl.updateCategory);
router.delete('/:id', requireRole('admin'), ctrl.deleteCategory);

module.exports = router;
