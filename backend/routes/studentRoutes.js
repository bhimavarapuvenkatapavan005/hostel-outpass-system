const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

/* Add Student */

router.post("/add", async(req,res)=>{

 const student = new Student(req.body);

 await student.save();

 res.json({message:"Student added"});

});

/* Delete Student */

router.delete("/delete/:id", async(req,res)=>{

 await Student.findByIdAndDelete(req.params.id);

 res.json({message:"Student removed"});

});

module.exports = router;