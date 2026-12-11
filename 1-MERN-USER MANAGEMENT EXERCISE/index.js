
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const userRoute = require('./routes/userRoute');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server is running"
    });
});

// User routes
app.use('/api/users', userRoute);

// Unknown route
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
});

// Central error handler (must be last)
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
