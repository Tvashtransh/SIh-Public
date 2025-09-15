require("dotenv").config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/Authclaimant");
const app = express();


// Middleware
app.use(cors());
app.use(cookieParser());
app.use(express.json());

// MongoDB connection
const MONGO_URL = "mongodb://127.0.0.1:27017/fra-sih";

mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })  
.then(() => console.log("MongoDB is  connected successfully"))
.catch((err) => console.error(err));
app.use("/", authRoute);
app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});
// Start the server

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});