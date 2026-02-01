const mongoose = require("mongoose");

//ODM (Object Data Model) for MongoDb
const studentSchema = new mongoose.Schema({
    name: {
        type:String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true,
    
    },
    enrollmentDate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
},
{
    timestamps: true, //create time and date, update time and date 
}
);

const Student = mongoose.model("Student", studentSchema); //Create schema

module.exports = Student;
