const Claimant = require("../model/claimant");
const { createSecretToken } = require("../middlewares/ClaimantAuth");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req, res, next) => {
  try {
    const { name,aadhaarNumber,contactNumber,gender,password,email, tribeCategory,village,family} = req.body;
    const existingClaimant = await Claimant.findOne({ aadhaarNumber});
    if (existingClaimant) {
      return res.json({ message: "User already exists" });
    }
 const hashedPassword = await bcrypt.hash(password, 10);

  const claimant =   await Claimant.create({
      name,
      contactNumber,
      password: hashedPassword,
      gender,
      email,
      tribeCategory,
      village,
      aadhaarNumber,family
    });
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
    const {  aadhaarNumber,password } = req.body;
      if(!password || !aadhaarNumber ){
      return res.json({message:'All fields are required'})
    }
    const claimant = await Claimant.findOne({ aadhaarNumber });
    if (!claimant) {
      return res.json({ message: "claimant not found", success: false });
    }   

    const isMatch = await bcrypt.compare(password, claimant.password);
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
