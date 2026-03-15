const mongoose = require("mongoose");

const OutpassSchema = new mongoose.Schema({

name:String,
rollNo:String,
year:String,
branch:String,
section:String,
roomNo:String,

leavingDate:String,
returnDate:String,

reason:String,

status:{
type:String,
default:"Pending"
}

});

module.exports = mongoose.model("Outpass",OutpassSchema);