const Claim = require("../model/claim.js");
const Claimant =  require("../model/claimant.js");


const Counter = require("../model/counter.js");
async function getNextPattaId() {
  const counter = await Counter.findOneAndUpdate(
    { id: "patta" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  
  const year = new Date().getFullYear(); // 2025
  const padded = String(counter.seq).padStart(3, "0"); // 001, 002...
  return `FRA-${year}-${padded}`;
}

// Create a new claim (with claimant auto-handling)
module.exports.createClaim = async (req, res) => {
  try {
    const { aadhaarNumber, claimType,forestLandArea } = req.body;

    // 1. Check if claimant already exists by Aadhaar
    const pattaId = await getNextPattaId();
    let claimant = await Claimant.findOne({ aadhaarNumber: aadhaarNumber });

    // 2. If not, create new claimant
    if (!claimant) {
      res.status(403).json({error:"claim cannot be created"});
    }

    // 3. Create new claim linked to claimant
    const claim = new Claim({
      claimType,
      forestLandArea,
      claimant: claimant._id,
      frapattaid:pattaId,
    });

    await claim.save();

    res.status(201).json({
      message: "Claim submitted successfully",
      claimId: claim._id,
      claimantId: claimant._id,
      frapattaid:pattaId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
