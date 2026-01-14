const express = require('express');
const router = express.Router();
const { createMembership, getExpiringMemberships } = require('../controllers/membership.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/', protect, authorize('admin', 'staff', 'owner'), createMembership);
router.get('/expiring', protect, authorize('admin', 'staff', 'owner'), getExpiringMemberships);

module.exports = router;
