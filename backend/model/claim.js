const mongoose = require('mongoose');
const ClaimSchema = new mongoose.Schema({
  claimant: { type: mongoose.Schema.Types.ObjectId, ref: "Claimant", required: true },
  claimType: { type: String, enum: ["Individual", "Community"], required: true },
  forestLandArea: { type: Number, required: true }, // in hectares
  landCoordinates: [{ lat: Number, lng: Number }], // geo points
  frapattaid:{type:String,unique:true},
  rightsRequested: [
    {
      type: String,
      enum: [
        "Habitation",
        "Cultivation",
        "MinorForestProduce",
        "Grazing",
        "HabitatRights",
        "CommunityForestManagement"
      ]
    }
  ],
  documents: [
    {
      docType: String,
      fileUrl: String, // path to uploaded file
      uploadedAt: { type: Date, default: Date.now }
    }
  ],
  gramSabhaResolution: {
  passed: { type: Boolean, default: false },
  date: Date,
  resolutionFile: String, // PDF or scan
}
,
  status: {
    type: String,
    enum: [
      "Submitted",
      "RecommendedByGramSabha",
      "ApprovedBySDLC",
      "ApprovedByDLC",
      "Rejected"
    ],
    default: "Submitted"
  },
  remarks: String,
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model("Claim",ClaimSchema);