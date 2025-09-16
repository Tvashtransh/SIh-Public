require("dotenv").config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const cookieParser = require("cookie-parser");
const ClaimantRouter = require("./routes/claimantroutes.js");
const AdminRouter = require("./routes/adminroutes.js");
const app = express();


// Middleware
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// MongoDB connection
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)  
.then(() => console.log("MongoDB is  connected successfully"))
.catch((err) => console.error(err));

app.use("/api", ClaimantRouter);
app.use("/admin",AdminRouter);
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});