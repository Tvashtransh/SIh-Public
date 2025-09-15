const mongoose = require('mongoose');
const bcrypt= require('bcryptjs');
const FamilyMemberSchema = new mongoose.Schema({
  name: String,
  age: Number,
  relation: String,
});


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
  familyMembers: [FamilyMemberSchema],

  createdAt: { type: Date, default: Date.now },
});

ClaimantSchema.pre("save", async function (next) {
  this.aadhaarNumber = await bcrypt.hash(this.aadhaarNumber, 12);
  next();
});




module.exports  = mongoose.model("Claimant", ClaimantSchema);





