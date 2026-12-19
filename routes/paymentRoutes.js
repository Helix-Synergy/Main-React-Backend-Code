// Backend for Helix/routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/authMiddleware'); // Your custom auth middleware

// Route to initiate a payment (e.g., when a user submits the registration form)
// This route requires authentication via source token.
router.post('/initiate', authMiddleware, paymentController.initiatePayment);

// Route for PayPal webhooks to confirm payments.
// This route requires the raw body parser for signature verification.
// IMPORTANT: This route MUST match the URL you configured in your PayPal Developer Dashboard for webhooks.
router.post('/paypal-webhook', paymentController.confirmPayment);

module.exports = router;
