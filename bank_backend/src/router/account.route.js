const express = require("express");
const accountController = require("src/controllers/account.controller.js");
const authMiddleware = require("src/middlewares/auth.middleware.js");

const route = express.Router();

route.post('/',  authMiddleware.authMiddleWare,accountController.createTransaction)

route.get("/", authMiddleware.authMiddleWare, accountController.getUserAccountsController)

route.get("/balance/:accountId", authMiddleware.authMiddleWare, accountController.getAccountBalanceController)

module.exports = route;