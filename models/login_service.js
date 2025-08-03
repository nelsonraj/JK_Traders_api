const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    phonenumber: String,
    address: String,
    password: String,
    usertype: String,
    token: String,
  });
  
  module.exports = mongoose.model("user", userSchema);
