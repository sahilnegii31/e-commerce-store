const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = reqiure('jsonwebtoken');

const generateAuthToken = (userId) => {
    return jwt.sign({id : userId} , process.env.JWT_SECRET , {expiresIn : '1h'});
}

const registerUser = async (req , res) => {
    const { username , email , password} = req.body;
    if(!username || !email || !password){
        return res.status(400).json({message : "All fields are required"});
    }
    // Check if user already exists
    const existingUser = await userModel.findOne({email : email});
    if(existingUser){
        return res.status(400).json({message : "User already exists"});
    }
    // Create new user
    const hashedPassword = await bcrypt.hash(password , 10);

    if(!hashedPassword){
        return res.status(500).json({message : "Error hashing password"});
    }
    const newUser = new userModel({
        username,
        email,
        password : hashedPassword
    });
    await newUser.save();
    res.status(201).json({message : "User registered successfully"});
}

const loginUser = async (req , res) => {
    const email = req.body.email;
    const password = req.body.password;

    if(!email || !password){
        return res.status(400).json({message : "All fields are required"});
    }
    // Check if user exists
    const existingUser = await userModel.findOne({email : email});
    if(!existingUser){
        return res.status(400).json({message : "User does not exist"});
    }
    // Check password
    const isPasswordValid = await bcrypt.compare(password , existingUser.password);
    if(!isPasswordValid){
        return res.status(400).json({message : "Invalid password"});
    }

    const token = existingUser.generateAuthToken();

    res.status(200).json({message : "User logged in successfully"});
}

const logoutUser = async (req , res) => {
    // Invalidate the token on the client side by removing it from local storage or cookies
    res.clearCookie('token' ,  {
        httpOnly : true,
        secure : process.env.NODE_ENV === 'production',
        sameSite : 'lax',
    })
    res.status(200).json({message : "User logged out successfully"});
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser
}  