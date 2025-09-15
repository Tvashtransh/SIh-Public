import mongoose from "mongoose";
import bcrypt from "bcrypt";

// Admin / Official schema
const AdminSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  contactNumber: String,

  // Role-based access
  role: {
    type: String,
    enum: [
      "GramSabha",       // verifies & passes resolutions
      "SDLCOfficer",     // reviews claims at subdivision level
      "DLCOfficer",      // final approval authority
      "SuperAdmin"       // full system access
    ],
    required: true,
  },

  // Track activity
  assignedDistrict: String,
  assignedVillage: String,
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
});

// Hash password before saving
AdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Password check
AdminSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcryptjs.compare(candidatePassword, this.password);
};

export const Admin = mongoose.model("Admin", AdminSchema);

