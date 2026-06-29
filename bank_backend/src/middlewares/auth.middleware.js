const userModel = require("src/models/auth.model.js");
const jwt = require("jsonwebtoken");
const config = require("src/config/env.config.js");
const tokenBlacklistModel = require("src/models/blacklist.model.js");

async function authMiddleWare(req , res , next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    const isBlacklisted = await tokenBlacklistModel.findOne({token})

    if(isBlacklisted){
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

    try{
        const decoded = jwt.verify(token , config.JWT_SECRET);

        const user = await userModel.findById(decoded.userId);

        req.user = user;

        return next();

    }
    catch(err){
        return res.status(401).json({
            message: "Unauthorized access , token is invalid"
        })
    }
}

async function authSystemUserMiddleware(req , res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    const isBlacklisted = await tokenBlacklistModel.findOne({token})

    if(isBlacklisted){
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }


    try{
        const decoded = jwt.verify(token, config.JWT_SECRET)

        const user = await userModel.findById(decoded.userId).select("+systemUser")

        if(!user.systemUser){
            return res.status(403).json({
                message: "Forbidden access not a system user"
            })
        }

        req.user = user

        return next()
    }
    catch(err){
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }
}

module.exports = {authMiddleWare, authSystemUserMiddleware}