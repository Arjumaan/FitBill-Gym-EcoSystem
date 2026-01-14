const express = require('express');
const router = express.Router();
const { getMembers, getMemberById, updateMember } = require('../controllers/member.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', protect, authorize('admin', 'staff'), getMembers);
router.get('/:id', protect, getMemberById);
router.put('/:id', protect, updateMember);

module.exports = router;
