
const User = require('../model/userSchema');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const validatePassword = (password) => {
    const errors = [];

    if (password.length < 8)
        errors.push("Password must be at least 8 characters");

    if (!/[A-Z]/.test(password))
        errors.push("Password must contain an uppercase letter");

    if (!/[a-z]/.test(password))
        errors.push("Password must contain a lowercase letter");

    if (!/[^A-Za-z0-9]/.test(password))
        errors.push("Password must contain a special character");

    return errors;
};

const validateFields = (data, isUpdate = false) => {
    const errors = [];

    const allowedFields = [
        'name', 'email', 'password', 'age', 'role'
    ];

    Object.keys(data).forEach(field => {
        if (!allowedFields.includes(field)) {
            errors.push(`Invalid field: ${field}`);
        }
    });

    if (!isUpdate || data.name !== undefined) {
        if (typeof data.name !== 'string' || !data.name.trim()) {
            errors.push("Name is required");
        }
    }

    if (!isUpdate || data.email !== undefined) {
        if (typeof data.email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.push("Enter a valid email");
        }
    }

    if (!isUpdate || data.password !== undefined) {
        if (typeof data.password !== 'string') {
            errors.push("Password is required");
        } else {
            errors.push(...validatePassword(data.password));
        }
    }

    if (!isUpdate || data.age !== undefined) {
        if (typeof data.age !== 'number' ||
            !Number.isFinite(data.age) || data.age < 18) {
            errors.push("Age must be 18 or above");
        }
    }

    if (data.role !== undefined &&
        !['USER', 'ADMIN'].includes(data.role)) {
        errors.push("Role must be USER or ADMIN");
    }

    return errors;
};

const addUser = async (userData) => {
    const errors = validateFields(userData);

    if (errors.length) {
        const error = new Error("Validation failed");
        error.statusCode = 400;
        error.errors = errors;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await User.create({
        ...userData,
        email: userData.email.toLowerCase().trim(),
        name: userData.name.trim(),
        password: hashedPassword
    });

    return user;
};

const getAllUsers = async () => {
    return await User.find().select('-password');
};

const getAUser = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(id).select('-password');

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

const updateUser = async (id, updateData) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    if (!updateData || Object.keys(updateData).length === 0) {
        const error = new Error("Update body cannot be empty");
        error.statusCode = 400;
        throw error;
    }

    const errors = validateFields(updateData, true);

    if (errors.length) {
        const error = new Error("Validation failed");
        error.statusCode = 400;
        error.errors = errors;
        throw error;
    }

    const data = { ...updateData };

    if (data.email) {
        data.email = data.email.toLowerCase().trim();
    }

    if (data.name) {
        data.name = data.name.trim();
    }

    if (data.password) {
        data.password = await bcrypt.hash(data.password, 10);
    }

    const user = await User.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    ).select('-password');

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

const deleteUser = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user ID");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
};
