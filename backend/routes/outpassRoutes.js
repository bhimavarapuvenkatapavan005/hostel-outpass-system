const express = require("express");
const router = express.Router();

const Outpass = require("../models/Outpass");

/* Apply Request */

router.post("/apply", async (req,res)=>{

 try{

  const request = new Outpass(req.body);

  await request.save();

  res.json({message:"Request Submitted"});

 }catch(error){

  console.log(error);
  res.status(500).json({error:"Server Error"});

 }

});

/* Get All Requests */

router.get("/all", async (req,res)=>{

 const data = await Outpass.find();

 res.json(data);

});

/* Approve */

router.put("/approve/:id", async (req,res)=>{

 await Outpass.findByIdAndUpdate(
  req.params.id,
  {status:"Approved"}
 );

 res.json({message:"Approved"});

});

/* Reject */

router.put("/reject/:id", async (req,res)=>{

 await Outpass.findByIdAndUpdate(
  req.params.id,
  {status:"Rejected"}
 );

 res.json({message:"Rejected"});

});

module.exports = router;