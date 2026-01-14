const { sequelize } = require('../config/database');

const User = require('./User');
const Member = require('./Member');
const Plan = require('./Plan');
const Membership = require('./Membership');
const Attendance = require('./Attendance');
const Payment = require('./Payment');

// Associations

// User <-> Member
User.hasOne(Member, { foreignKey: 'userId', onDelete: 'CASCADE' });
Member.belongsTo(User, { foreignKey: 'userId' });

// Member <-> Membership
Member.hasMany(Membership, { foreignKey: 'memberId' });
Membership.belongsTo(Member, { foreignKey: 'memberId' });

// Plan <-> Membership
Plan.hasMany(Membership, { foreignKey: 'planId' });
Membership.belongsTo(Plan, { foreignKey: 'planId' });

// Member <-> Attendance
Member.hasMany(Attendance, { foreignKey: 'memberId' });
Attendance.belongsTo(Member, { foreignKey: 'memberId' });

// Member <-> Payment
Member.hasMany(Payment, { foreignKey: 'memberId' });
Payment.belongsTo(Member, { foreignKey: 'memberId' });

// Membership <-> Payment (Payment for a specific membership)
Membership.hasMany(Payment, { foreignKey: 'membershipId' });
Payment.belongsTo(Membership, { foreignKey: 'membershipId' });

module.exports = {
    sequelize,
    User,
    Member,
    Plan,
    Membership,
    Attendance,
    Payment
};
