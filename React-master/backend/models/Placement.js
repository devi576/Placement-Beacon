// backend/models/Placement.js

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  id: String,
  name: String,
  company: String,
  jobRole: String,
  package: String,
});

const Student = mongoose.model('Student', studentSchema);
module.exports=Student;