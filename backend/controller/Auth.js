const Claimant = require("../model/claimant");
const { createSecretToken } = require("../middlewares/ClaimantAuth");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req, res, next) => {
  try {
    const { name,aadhaarNumber,contactNumber,gender, tribeCategory} = req.body;
    const existingClaimant = await Claimant.findOne({ aadhaarNumber});
    if (existingClaimant) {
      return res.json({ message: "User already exists" });
    }
    const claimant = await Claimant.create({ name,aadhaarNumber,contactNumber,gender, tribeCategory});
    const token = createSecretToken(claimant._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });
    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, claimant });
    next();
  } catch (error) {
    console.error(error);
  }
};


module.exports.Login = async (req, res, next) => {
  try {
    const { contactNumber, aadhaarNumber } = req.body;
      if(!contactNumber || !aadhaarNumber ){
      return res.json({message:'All fields are required'})
    }
    const claimant = await Claimant.findOne({ contactNumber });
    if (!claimant) {
      return res.json({ message: "claimant not found", success: false });
    }   
    console.log(aadhaarNumber);
    console.log(claimant.aadhaarNumber);
    const isMatch = await bcrypt.compare(aadhaarNumber, claimant.aadhaarNumber);
    if (!isMatch) {
      return res.json({ message: "Invalid credentials", success: false,isMatch });
    }   
    const token = createSecretToken(claimant._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });
    res
      .status(200)
      .json({ message: "claimant logged in successfully", success: true, claimant });
    next();
  } catch (error) {
    console.error(error);
  }
};
