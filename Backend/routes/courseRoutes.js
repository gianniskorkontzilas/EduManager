const express = require("express");
const { getCourses, createCourse, updateCourse, deleteCourse, getCourse } = require("../controllers/courseController");
const router = express.Router();

router.get("/", getCourses);
router.post("/", createCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);
router.get("/:id", getCourse);


module.exports = router;
