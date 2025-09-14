import { Claim } from "../models/Claim.js";
import { Claimant } from "../models/Claimant.js";

// Create a new claim (with claimant auto-handling)
export const createClaim = async (req, res) => {
  try {
    const { claimant: claimantData, ...claimData } = req.body;

    // 1. Check if claimant already exists by Aadhaar
    let claimant = await Claimant.findOne({ aadhaarNumber: claimantData.aadhaarNumber });

    // 2. If not, create new claimant
    if (!claimant) {
      claimant = new Claimant(claimantData);
      await claimant.save();
    }

    // 3. Create new claim linked to claimant
    const claim = new Claim({
      ...claimData,
      claimant: claimant._id,
    });

    await claim.save();

    res.status(201).json({
      message: "Claim submitted successfully",
      claimId: claim._id,
      claimantId: claimant._id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
