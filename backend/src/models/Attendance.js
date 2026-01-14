const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Attendance = sequelize.define('Attendance', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    memberId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    checkInTime: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    checkOutTime: {
        type: DataTypes.DATE,
        allowNull: true
    },
    checkInMethod: {
        type: DataTypes.ENUM('qr', 'manual', 'face_id'),
        defaultValue: 'qr'
    },
    isValid: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    deviceInfo: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: 'ID or Name of the device used for scanning'
    }
}, {
    timestamps: true,
    indexes: [
        {
            fields: ['memberId', 'checkInTime']
        }
    ]
});

module.exports = Attendance;
