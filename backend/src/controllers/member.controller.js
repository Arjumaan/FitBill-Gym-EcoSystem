const { Member, User, Membership, Plan } = require('../models');

// @desc    Get all members
// @route   GET /api/members
// @access  Private/Admin/Staff
exports.getMembers = async (req, res) => {
    try {
        const members = await Member.findAll({
            include: [
                {
                    model: User,
                    attributes: ['firstName', 'lastName', 'email', 'isActive']
                },
                {
                    model: Membership,
                    as: 'Memberships',
                    where: { status: 'active' },
                    required: false, // Left join, include members without active plan
                    include: [{ model: Plan, attributes: ['name'] }]
                }
            ]
        });
        res.json(members);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get member by ID
// @route   GET /api/members/:id
// @access  Private
exports.getMemberById = async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id, {
            include: [
                { model: User, attributes: ['firstName', 'lastName', 'email'] },
                { model: Membership, include: [Plan] }
            ]
        });

        if (!member) {
            return res.status(404).json({ message: 'Member not found' });
        }

        res.json(member);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create new member (Admin functionality)
// @route   POST /api/members
// @access  Private/Admin
exports.createMember = async (req, res) => {
    // This could just call auth.register with role='member' internally or specific logic
    // For now, let's assume admins use the register endpoint or a specific optimized one
    res.status(501).json({ message: 'Use /api/auth/register for now' });
};

// @desc    Update member profile
// @route   PUT /api/members/:id
// @access  Private
exports.updateMember = async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id);

        if (!member) {
            return res.status(404).json({ message: 'Member not found' });
        }

        // Check permissions (Admin or the member themselves)
        // Note: req.user.id is userId, member has userId field.
        if (req.user.role !== 'admin' && req.user.role !== 'staff' && member.userId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await member.update(req.body);
        res.json(member);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
