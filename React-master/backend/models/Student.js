const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  jobRole: { type: String, required: true },
  package: { type: String, required: true },
});

module.exports = mongoose.model('Student', studentSchema);
