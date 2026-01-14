const express = require('express');
const router = express.Router();
const { getPlans, createPlan, updatePlan } = require('../controllers/plan.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getPlans);
router.post('/', protect, authorize('admin', 'owner'), createPlan);
router.put('/:id', protect, authorize('admin', 'owner'), updatePlan);

module.exports = router;
