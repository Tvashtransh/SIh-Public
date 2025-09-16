// routes/adminRoutes.js
const express = require("express");
const { registerAdmin, loginAdmin } = require("../controller/admincontroller.js");
const { verifyToken, authorizeRoles } = require("../middlewares/AdminAuth.js");

const router = express.Router();

// Auth
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Dashboards
router.get(
  "/dashboard/gramsabha",
  verifyToken,
  authorizeRoles("GramSabha"),
  (req, res) => res.json({ message: "Gram Sabha Dashboard Data" })
);

router.get(
  "/dashboard/sdlc",
  verifyToken,
  authorizeRoles("SDLCOfficer"),
  (req, res) => res.json({ message: "SDLC Officer Dashboard Data" })
);

router.get(
  "/dashboard/dlc",
  verifyToken,
  authorizeRoles("DLCOfficer"),
  (req, res) => res.json({ message: "DLC Officer Dashboard Data" })
);

router.get(
  "/dashboard/superadmin",
  verifyToken,
  authorizeRoles("SuperAdmin"),
  (req, res) => res.json({ message: "Super Admin Dashboard Data" })
);

module.exports = router;
