const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("src/router/auth.route.js");
const accountRouter = require("src/router/account.route.js");
const transactionRoutes = require("src/router/transaction.route.js");

const app = express();
app.use(express.json());
app.use(cookieParser());

/**
 * Authentication Prefix
 */
app.use('/api/auth', authRouter);

app.use('/api/account', accountRouter);

app.use('/api/transaction', transactionRoutes);

module.exports = app;