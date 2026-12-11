
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        validate: {
            validator: value => value.length > 0,
            message: "Name cannot be empty"
        }
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Enter a valid email"
        ]
    },

    password: {
        type: String,
        required: [true, "Password is required"],
        select: false
    },

    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [18, "Age must be 18 or above"]
    },

    role: {
        type: String,
        enum: {
            values: ['USER', 'ADMIN'],
            message: "Role must be USER or ADMIN"
        },
        default: 'USER'
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
