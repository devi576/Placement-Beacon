const mongoose = require('mongoose');

// Define the HighestPackage schema
const highestPackageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  jobRole: { type: String, required: true },
  package: { type: Number, required: true }, // Store package as a number for sorting
});

// Export the model
module.exports = mongoose.model('HighestPackage', highestPackageSchema);
