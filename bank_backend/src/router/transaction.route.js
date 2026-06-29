const {Router} = require("express");
const authMiddleware = require("src/middlewares/auth.middleware.js");
const transactionController = require("src/controllers/transaction.controller.js");

const transactionRoutes = Router();

transactionRoutes.post('/',authMiddleware.authMiddleWare, transactionController.createTransaction)

transactionRoutes.post('/system/initial-funds', authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction);

module.exports = transactionRoutes;