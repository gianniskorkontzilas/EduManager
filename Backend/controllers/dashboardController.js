const logger = require('../utils/logger');
const Student = require('../models/studentModel'); 
const Course = require('../models/courseModel');   

const getDashboardStats = async () => {
    const totalStudents = await Student.countDocuments();
    const activeCourses = await Course.countDocuments({ status: "active" });
    const activeStudents = await Student.countDocuments({ status: "active"});
    const graduates = 0;
    const successRate = totalStudents === 0 ? 0 : Math.round((activeStudents / totalStudents) * 100);

    return {
        totalStudents,
        activeCourses,
        graduates,
        successRate
    };
};

const getStats = async (req, res) => {
    try {
        const stats = await getDashboardStats(); 
        logger.info('Dashboard statistics retrieved successfully:', stats);
        res.json(stats);  
    } catch (error) {
        logger.error('Error fetching dashboard stats:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getStats };
