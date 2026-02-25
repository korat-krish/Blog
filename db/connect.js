const mongoose = require("mongoose");

const db = () =>
{
	mongoose.connect('mongodb://localhost:27017/Blog').then(()=>{
		console.log("mongodb connnected successfully");
	}).catch((err)=>{
		console.log("ERROR : ",err);
	});
}
module.exports = db;