const userModel = require("src/models/auth.model.js");
const jwt = require("jsonwebtoken");
const config = require("src/config/env.config.js")
const emailService = require("src/services/email.service.js");
const tokenBlacklistModel = require("src/models/blacklist.model.js");

async function userRegisterController(req , res) {
    const {email , name , password} = req.body

    const isUserExist = await userModel.findOne({
        $or:[
            {email},
            {name}
        ]
    })

    if(isUserExist){
        return res.status(422).json({
            message:"Name or Email already Exists",
            status:"failed"
        })
    }

    const user = await userModel.create({
        email,
        password,
        name
    })

    const token = jwt.sign({
        userId: user._id
    },config.JWT_SECRET,{
        expiresIn: "3d"
    })

    res.cookie("token", token)

    res.status(201).json({
        message: "User Registered Successfully",
        user:{
            _id: user._id,
            name: user.name,
            email: user.email
        },
        token
    })

    await emailService.sendRegistrationEmail(user.email, user.name);
}

async function userLoginController(req , res){
    const {email , password} = req.body

    const user = await userModel.findOne({email}).select("+password");

    if(!user){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

    const isPasswordValid = await user.comparePassword(password);

    if(!isPasswordValid){
        return res.status(401).json({
            message:"Email or Password is invalid"
        })
    }

     const token = jwt.sign({
        userId: user._id
    },config.JWT_SECRET,{
        expiresIn: "3d"
    })

    res.cookie("token", token)

    res.status(200).json({
        message: "User logedin Successfully",
        user:{
            userId: user._id,
            name: user.name,
            email: user.email
        },
        token
    })
}

async function userLogoutController(req , res){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if(!token){
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }

    await tokenBlacklistModel.create({
        token: token
    })

    res.clearCookie("token");

    return res.status(200).json({
        message: "User logged out successfully"
    })
}

module.exports = {userRegisterController, userLoginController, userLogoutController};
