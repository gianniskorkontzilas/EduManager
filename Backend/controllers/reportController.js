const Student = require("../models/studentModel");
const Course = require("../models/courseModel");

const getStudentReports = async () => {
  try {
    const totalStudents = await Student.countDocuments();
    const activeStudents = await Student.countDocuments({ status: "active" });
    const graduatedStudents = await Student.countDocuments({ status: "graduated" });

    return {
      totalStudents,
      activeStudents,
      graduatedStudents
    };
  } catch (error) {
    throw new Error("Error fetching student stats: " + error.message);
  }
};

const getCourseReports = async () => {
  try {
    const totalCourses = await Course.countDocuments();
    const activeCourses = await Course.countDocuments({ status: "active" });

    return {
      totalCourses,
      activeCourses
    };
  } catch (error) {
    throw new Error("Error fetching course stats: " + error.message);
  }
};

module.exports = {
  getStudentReports,
  getCourseReports
};
