const express = require("express");
const { healthCheck, detailedHealthCheck } = require("../controllers/healthCheckController");
const router = express.Router();

// Basic health check route
router.get('/health', healthCheck);

// Detailed health check route
router.get('/health/detailed', detailedHealthCheck);

module.exports = router;