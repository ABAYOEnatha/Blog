const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const ctrl = require('../controllers/tagController');

router.use(authenticate);

router.post('/', requireRole('admin'), ctrl.createTag);
router.get('/', ctrl.listTags);
router.put('/:id', requireRole('admin'), ctrl.updateTag);
router.delete('/:id', requireRole('admin'), ctrl.deleteTag);

module.exports = router;
