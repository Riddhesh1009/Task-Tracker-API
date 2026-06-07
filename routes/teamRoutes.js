const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const protect = require('../middleware/auth');

router.use(protect);

router.post('/', teamController.createTeam);
router.post('/:teamId/invite', teamController.inviteToTeam);

module.exports = router;