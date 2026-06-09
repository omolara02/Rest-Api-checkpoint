// Import mongoose
const mongoose = require("mongoose");

// Create User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  age: {
    type: Number,
  },
});

// Export the model
module.exports = mongoose.model("User", userSchema);