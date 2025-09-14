const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
const MONGO_URL = "mongodb://localhost:27017/fra-sih";

mongoose.connect(MONGO_URL).then(()=>{console.log("Mongoose connected")});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});