const express = require('express');
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostsByUser,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  sharePost
} = require('../controllers/postController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createPost);
router.get('/', getAllPosts);
router.get('/user/:userId', getPostsByUser);
router.get('/:id', getPostById);
router.put('/:id', authMiddleware, updatePost);
router.delete('/:id', authMiddleware, deletePost);
router.put('/:id/like', authMiddleware, toggleLike);

// ✅ THIS MUST EXIST
router.post('/:id/comments', authMiddleware, addComment); 

router.post('/:id/share', authMiddleware, sharePost);

module.exports = router;
