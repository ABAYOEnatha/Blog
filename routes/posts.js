const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireAnyRole } = require('../middleware/roles');
const ctrl = require('../controllers/postController');

router.use(authenticate);

router.post('/', requireAnyRole(['author']), ctrl.createPost);
router.get('/', ctrl.listPostsForUser);
router.get('/:id', ctrl.getPostById);
router.put('/:id', ctrl.updatePost);
router.delete('/:id', ctrl.deletePost);

module.exports = router;
