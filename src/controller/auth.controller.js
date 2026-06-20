const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

 const registerUser = async (req, res)=>{
    const {username, email, password} = req.body;
    const isUserExist = await User.findOne({email});
    if(isUserExist){
        return res.status(400).json({message:'User already exists Please try login'});

    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User.create({
        username,
        email,
        hashedPassword
        
    }); 
    await newUser.save();
    res.status(201).json({message:'User registered successfully'});
}

const loginUser = async (req, res)=>{
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message:'User not found Please try register'});
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({message:'Invalid credentials'});
    }
    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'});
    res.status(200).json({token});

}

module.exports = {registerUser, loginUser};