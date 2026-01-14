-- FitBill Database Schema
-- Run this in phpMyAdmin > SQL tab to create all necessary tables and some seed data.

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Users Table
DROP TABLE IF EXISTS `Users`;

CREATE TABLE `Users` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `role` ENUM('owner', 'staff', 'member') DEFAULT 'member',
    `firstName` VARCHAR(255) DEFAULT NULL,
    `lastName` VARCHAR(255) DEFAULT NULL,
    `isActive` TINYINT(1) DEFAULT 1,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `email` (`email`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 2. Members Table
DROP TABLE IF EXISTS `Members`;

CREATE TABLE `Members` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `userId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `phoneNumber` VARCHAR(255) NOT NULL,
    `emergencyContact` VARCHAR(255) DEFAULT NULL,
    `address` TEXT DEFAULT NULL,
    `dateOfBirth` DATE DEFAULT NULL,
    `gender` ENUM(
        'male',
        'female',
        'other',
        'prefer_not_to_say'
    ) DEFAULT NULL,
    `qrCodeData` VARCHAR(255) DEFAULT NULL,
    `profilePictureUrl` VARCHAR(255) DEFAULT NULL,
    `joinDate` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `notes` TEXT DEFAULT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `userId` (`userId`),
    UNIQUE KEY `qrCodeData` (`qrCodeData`),
    CONSTRAINT `members_userid_foreign_idx` FOREIGN KEY (`userId`) REFERENCES `Users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 3. Plans Table
DROP TABLE IF EXISTS `Plans`;

CREATE TABLE `Plans` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT DEFAULT NULL,
    `price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `durationDays` INTEGER NOT NULL,
    `type` ENUM(
        'standard',
        'student',
        'couple',
        'corporate',
        'vip'
    ) DEFAULT 'standard',
    `features` JSON DEFAULT NULL,
    `isActive` TINYINT(1) DEFAULT 1,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 4. Memberships Table
DROP TABLE IF EXISTS `Memberships`;

CREATE TABLE `Memberships` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `memberId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `planId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `startDate` DATETIME NOT NULL,
    `endDate` DATETIME NOT NULL,
    `status` ENUM(
        'active',
        'expired',
        'paused',
        'cancelled',
        'pending'
    ) DEFAULT 'pending',
    `amountPaid` DECIMAL(10, 2) NOT NULL,
    `autoRenew` TINYINT(1) DEFAULT 0,
    `lastRenewalReminderSentAt` DATETIME DEFAULT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    INDEX `membership_status_enddate` (`status`, `endDate`),
    CONSTRAINT `memberships_memberid_foreign_idx` FOREIGN KEY (`memberId`) REFERENCES `Members` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE,
    CONSTRAINT `memberships_planid_foreign_idx` FOREIGN KEY (`planId`) REFERENCES `Plans` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 5. Attendances Table
DROP TABLE IF EXISTS `Attendances`;

CREATE TABLE `Attendances` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `memberId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `checkInTime` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `checkOutTime` DATETIME DEFAULT NULL,
    `checkInMethod` ENUM('qr', 'manual', 'face_id') DEFAULT 'qr',
    `isValid` TINYINT(1) DEFAULT 1,
    `deviceInfo` VARCHAR(255) DEFAULT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    INDEX `attendance_member_checkin` (`memberId`, `checkInTime`),
    CONSTRAINT `attendances_memberid_foreign_idx` FOREIGN KEY (`memberId`) REFERENCES `Members` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 6. Payments Table
DROP TABLE IF EXISTS `Payments`;

CREATE TABLE `Payments` (
    `id` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `memberId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    `membershipId` CHAR(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
    `amount` DECIMAL(10, 2) NOT NULL,
    `currency` VARCHAR(3) DEFAULT 'USD',
    `paymentMethod` ENUM(
        'cash',
        'card',
        'upi',
        'bank_transfer'
    ) DEFAULT 'cash',
    `transactionId` VARCHAR(255) DEFAULT NULL,
    `status` ENUM(
        'pending',
        'completed',
        'failed',
        'refunded'
    ) DEFAULT 'pending',
    `paidAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `notes` TEXT DEFAULT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `payments_memberid_foreign_idx` FOREIGN KEY (`memberId`) REFERENCES `Members` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE,
    CONSTRAINT `payments_membershipid_foreign_idx` FOREIGN KEY (`membershipId`) REFERENCES `Memberships` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- SEED DATA --

-- Seed Plans
INSERT INTO
    `Plans` (
        `id`,
        `name`,
        `description`,
        `price`,
        `durationDays`,
        `type`,
        `isActive`,
        `createdAt`,
        `updatedAt`,
        `features`
    )
VALUES (
        'plan-001',
        'Monthly Standard',
        'Access to gym floor',
        49.99,
        30,
        'standard',
        1,
        NOW(),
        NOW(),
        '["Gym Access", "Locker"]'
    ),
    (
        'plan-002',
        'Yearly VIP',
        'All access pass',
        499.99,
        365,
        'vip',
        1,
        NOW(),
        NOW(),
        '["Gym Access", "Sauna", "Personal Trainer", "Towel Service"]'
    ),
    (
        'plan-003',
        'Student Saver',
        'Discounted plan for students',
        29.99,
        30,
        'student',
        1,
        NOW(),
        NOW(),
        '["Gym Access", "Off-peak hours"]'
    );

SET FOREIGN_KEY_CHECKS = 1;