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
    const { claimType,forestLandArea } = req.body;

    // 1. Check if claimant already exists by Aadhaar
    const pattaId = await getNextPattaId();
    let claimant = await Claimant.findOne({ _id:req.user.id });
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
module.exports.fileupload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;

    // 👉 Call OCR service (replace with actual API call)
    // Example:
    // const ocrResponse = await axios.post("http://ocr-service/extract", { filePath });
    
    // Mock data for now
    const ocrResponse = {
      claimantName: "Raghav",
      village: "Indore",
      surveyNumber: "12345",
      landArea: "2.5 Acres"
    };

    // 👉 IMPORTANT: Don't save to DB here
    res.status(200).json({
      message: "Patta uploaded & data extracted",
      extractedData: ocrResponse,
      filePath: filePath // optional: if frontend needs to show uploaded file
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

