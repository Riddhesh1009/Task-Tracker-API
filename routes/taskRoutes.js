const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const teamController = require('../controllers/teamController');
const protect = require('../middleware/auth');

router.use(protect); // Secure all task management routes

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.put('/:id', taskController.updateTask);

// Collaboration nested inside task resource routing
router.post('/:taskId/comments', teamController.addComment);
router.post('/:taskId/attachments', teamController.addAttachment);

module.exports = router;