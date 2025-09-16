const express = require('express');
const Router = express.Router();
const {Signup,Login}  = require("../controller/Auth");
const {createClaim} = require("../controller/claim");
const verify = require('../middlewares/verifyclaimant');

Router.post('/create-claim',verify,createClaim);
Router.post('/claimant/register',Signup);
Router.post('/claimant/login',Login);
module.exports = Router;