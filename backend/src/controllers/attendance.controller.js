const { Attendance, Member, Membership } = require('../models');
const { Op } = require('sequelize');

// @desc    QR Check-in
// @route   POST /api/attendance/checkin
// @access  Private/Staff (The scanner device is authenticated as staff)
exports.checkIn = async (req, res) => {
    try {
        const { qrCodeData, location, deviceInfo } = req.body;

        // Find Member by QR
        const member = await Member.findOne({ where: { qrCodeData } });
        if (!member) {
            return res.status(404).json({ message: 'Invalid QR Code' });
        }

        // Check Active Membership
        const activeMembership = await Membership.findOne({
            where: {
                memberId: member.id,
                status: 'active',
                endDate: { [Op.gte]: new Date() }
            }
        });

        if (!activeMembership) {
            return res.status(400).json({
                message: 'Membership Expired or Inactive',
                member: { name: member.User ? `${member.User.firstName} ${member.User.lastName}` : 'Member' }
            });
        }

        // Check if already checked in today and not checked out
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const existingCheckIn = await Attendance.findOne({
            where: {
                memberId: member.id,
                checkInTime: { [Op.gte]: startOfDay },
                checkOutTime: null
            }
        });

        if (existingCheckIn) {
            return res.status(400).json({ message: 'Member already checked in today.' });
        }

        // Record Check-in
        const attendance = await Attendance.create({
            memberId: member.id,
            checkInTime: new Date(),
            deviceInfo,
            isValid: true
        });

        res.status(201).json({
            success: true,
            message: 'Check-in Successful',
            member: member,
            membership: activeMembership
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get daily attendance
// @route   GET /api/attendance/daily
// @access  Private/Admin
exports.getDailyAttendance = async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const attendance = await Attendance.findAll({
            where: {
                checkInTime: { [Op.gte]: startOfDay }
            },
            include: [{ model: Member, attributes: ['id', 'qrCodeData'] }] // Add User info here if needed via Nested Include
        });
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
