const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { createAuthor, listUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');

router.use(authenticate);

router.get('/', requireRole('admin'), listUsers);
router.post('/author', requireRole('admin'), createAuthor);
router.get('/:id', requireRole('admin'), getUser);
router.put('/:id', requireRole('admin'), updateUser);
router.delete('/:id', requireRole('admin'), deleteUser);

module.exports = router;
