const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: [true,"Email is required"],
        trim: true,
        lowercase: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"invaild email"],
        unique: [true,"Email should be unique"]
    },
    name:{
        type: String,
        required: [true,"Name is Required"]
    },
    password:{
        type: String,
        required: [true,"Password is Required"],
        minlength: [6,"Password must contain more than 6 characters"],
        select: false
    },
    systemUser:{
        type: Boolean,
        default: false,
        immutable: true,
        select: false
    }
},{
    timestamps: true
})

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password); 
}

const userModel = new mongoose.model("users", userSchema);

module.exports = userModel;