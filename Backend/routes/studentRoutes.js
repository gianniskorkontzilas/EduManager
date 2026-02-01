const express = require("express");
const { getStudents, createStudent, updateStudent, deleteStudent,searchStudent, getStudentById } = require("../controllers/studentController");

const router = express.Router();


router.get("/search", searchStudent)

router.get("/", getStudents);
router.post("/", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.get("/:id", getStudentById);

module.exports = router;
