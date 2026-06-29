const express = require("express");
const authController = require("src/controllers/auth.controller.js");

const route = express.Router();

route.post('/register', authController.userRegisterController);

route.post('/login', authController.userLoginController);

route.post('/logout', authController.userLogoutController)

module.exports = route;