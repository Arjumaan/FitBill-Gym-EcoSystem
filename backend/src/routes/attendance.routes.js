const express = require('express');
const router = express.Router();
const { checkIn, getDailyAttendance } = require('../controllers/attendance.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/checkin', protect, authorize('staff', 'admin', 'owner'), checkIn);
router.get('/daily', protect, authorize('staff', 'admin', 'owner'), getDailyAttendance);

module.exports = router;
