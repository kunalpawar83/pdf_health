const express = require('express');
const router = express.Router();
const { generateReport} = require("../controller/report.controller.js");
const authMiddleware = require("../middleware/auth.middleware.js");


router.post("/generate",authMiddleware,generateReport);

module.exports = router;