require("dotenv").config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const cookieParser = require("cookie-parser");
const Router = require("./routes");
const app = express();


// Middleware
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// MongoDB connection
const MONGO_URL = "mongodb://127.0.0.1:27017/fra-sih";

mongoose.connect(MONGO_URL)  
.then(() => console.log("MongoDB is  connected successfully"))
.catch((err) => console.error(err));

app.use("/", Router);
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});