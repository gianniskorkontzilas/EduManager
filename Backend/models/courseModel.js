const mongoose = require("mongoose");

//ODM (Object Data Model) for MongoDb
const courseSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            unique: true
        },
        description:{
            type: String,
            required: true
        },
        duration: {
            type: Number,
            required: true
        },
        status:{
            type: String,
            enum:["active", "inactive"],
            default: "active"
        }
    },{
        timestamps: true //create time and date, update time and date
    }
);

const Course  = mongoose.model("Course", courseSchema); //Create schema

module.exports = Course;
