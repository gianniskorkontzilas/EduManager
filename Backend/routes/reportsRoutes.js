const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

// Endpoint for students report
router.get("/students", async (req, res) => {
  try {
    const studentReports = await reportController.getStudentReports();
    res.json(studentReports);
  } catch (error) {
    console.error("Error fetching student stats:", error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint for courses report
router.get("/courses", async (req, res) => {
  try {
    const courseReports = await reportController.getCourseReports();
    res.json(courseReports);
  } catch (error) {
    console.error("Error fetching course stats:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
