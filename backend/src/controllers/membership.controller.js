const { Membership, Plan, Member, Payment } = require('../models');
const { Op } = require('sequelize');

// @desc    Assign plan to member (Create Membership)
// @route   POST /api/memberships
// @access  Private/Admin/Staff
exports.createMembership = async (req, res) => {
    try {
        const { memberId, planId, startDate, amountPaid, paymentMethod } = req.body;

        const plan = await Plan.findByPk(planId);
        if (!plan) return res.status(404).json({ message: 'Plan not found' });

        const member = await Member.findByPk(memberId);
        if (!member) return res.status(404).json({ message: 'Member not found' });

        // Calculate end date based on plan duration
        const start = new Date(startDate || Date.now());
        const end = new Date(start);
        end.setDate(end.getDate() + plan.durationDays);

        // Create Membership
        const membership = await Membership.create({
            memberId,
            planId,
            startDate: start,
            endDate: end,
            status: 'active',
            amountPaid: amountPaid || plan.price,
        });

        // Record Payment
        await Payment.create({
            memberId,
            membershipId: membership.id,
            amount: amountPaid || plan.price,
            paymentMethod: paymentMethod || 'cash',
            status: 'completed',
            paidAt: new Date()
        });

        res.status(201).json(membership);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get expiring memberships
// @route   GET /api/memberships/expiring
// @access  Private/Admin
exports.getExpiringMemberships = async (req, res) => {
    try {
        const { days = 7 } = req.query;
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + parseInt(days));

        const memberships = await Membership.findAll({
            where: {
                status: 'active',
                endDate: {
                    [Op.between]: [new Date(), futureDate]
                }
            },
            include: [
                { model: Member, include: ['User'] },
                { model: Plan }
            ]
        });

        res.json(memberships);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
