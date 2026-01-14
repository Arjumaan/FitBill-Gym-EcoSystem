const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Plan = sequelize.define('Plan', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00
    },
    durationDays: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Duration of the plan in days (e.g., 30, 90, 365)'
    },
    type: {
        type: DataTypes.ENUM('standard', 'student', 'couple', 'corporate', 'vip'),
        defaultValue: 'standard'
    },
    features: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'List of features included (e.g. ["Sauna", "Group Classes"])'
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    timestamps: true
});

module.exports = Plan;
