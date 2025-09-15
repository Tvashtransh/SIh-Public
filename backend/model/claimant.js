const mongoose = require('mongoose');
const ClaimantSchema = new mongoose.Schema({
  // Personal info
  name: { type: String, required: true },
  spouseName: String,
  fatherOrMotherName: String,
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  aadhaarNumber: { type: String, unique: true },
  contactNumber: String,

  // Address info
  address: String,
  village: String,
  gramPanchayat: String,
  tehsil: String,
  district: String,
  state: String,

  // Tribe status
  tribeCategory: { type: String, enum: ["ST", "OTFD"], required: true },

  // Family members
  family: [{
name: String,
  age: Number,
  relation: String,
  }],

  createdAt: { type: Date, default: Date.now },
});






module.exports  = mongoose.model("Claimant", ClaimantSchema);





