const mongoose=require("mongoose");

const connectDB=async()=>
{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("true: MongoDB connect successflly");
        
    } catch (error) {
        console.error("can not connect ",error);
        process.exit(1);
    }
};
module.exports=connectDB;