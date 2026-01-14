const { Member, Payment, Attendance, Membership, Plan } = require('../models');
const { Op, fn, col } = require('sequelize');

exports.getDashboardStats = async (req, res) => {
    try {
        // 1. Total Active Members
        const activeMembers = await Membership.count({
            where: { status: 'active' }
        });

        // 2. Revenue (All time & This Month)
        const totalRevenue = await Payment.sum('amount');

        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const monthlyRevenue = await Payment.sum('amount', {
            where: { paidAt: { [Op.gte]: startOfMonth } }
        });

        // 3. Daily Attendance
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dailyAttendance = await Attendance.count({
            where: { checkInTime: { [Op.gte]: today } }
        });

        // 4. Expiring Soon (Next 7 days)
        const nextWeek = new Date();
        nextWeek.setDate(today.getDate() + 7);

        const expiringSoon = await Membership.count({
            where: {
                status: 'active',
                endDate: { [Op.between]: [today, nextWeek] }
            }
        });

        res.json({
            activeMembers,
            totalRevenue: totalRevenue || 0,
            monthlyRevenue: monthlyRevenue || 0,
            dailyAttendance,
            expiringSoon
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
