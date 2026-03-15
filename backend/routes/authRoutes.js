const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

/* Register */

router.post("/register", async (req,res)=>{

try{

const user = new Student(req.body);

await user.save();

res.json({message:"User registered successfully"});

}catch(error){

console.log(error);
res.status(500).json({error:"Server Error"});

}

});

/* Login */

router.post("/login", async (req,res)=>{

const {rollNo,password} = req.body;

const user = await Student.findOne({rollNo});

if(!user){
return res.json({message:"User not found"});
}

if(user.password !== password){
return res.json({message:"Incorrect password"});
}

res.json({message:"Login successful",user});

});

module.exports = router;