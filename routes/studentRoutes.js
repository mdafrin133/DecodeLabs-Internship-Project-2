const express = require("express");

const router = express.Router();


let students = [
    {
        id: 1,
        name: "Afreen",
        course: "Full Stack Development"
    }
];


// GET all students

router.get("/", (req,res)=>{

    res.json(students);

});


// POST new student

router.post("/", (req,res)=>{

    const student = {

        id: students.length + 1,
        name: req.body.name,
        course: req.body.course

    };


    if(!student.name){

        return res.status(400).json({

            message:"Name is required"

        });

    }


    students.push(student);


    res.status(201).json({

        message:"Student added successfully",
        student

    });


});


module.exports = router;