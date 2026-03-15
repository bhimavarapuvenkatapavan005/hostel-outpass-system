const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({

 name:String,
 rollNo:String,
 year:String,
 branch:String,
 section:String,
 roomNo:String,
 email:String,
 password:String

});

module.exports = mongoose.model("Student",StudentSchema);