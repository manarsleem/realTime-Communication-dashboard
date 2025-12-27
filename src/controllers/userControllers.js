const User=require("../model/user")

//Get users 
exports.getUsers=async(req,res,next)=>{
    try {
        const users =await User.find().select("-password");
        res.json(users);
    } catch (error) {
        next(error);
    }
}

//Add user 
exports.addUser= async(req,res,next)=>{
    try{
        const user =await User.create(req.body);
        res.status(201).json(user);
    } catch(error){

        next(error);
    }
    
}