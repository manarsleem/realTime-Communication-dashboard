const {Server}=require("socket.io");
const User =require("../src/model/user");

const initSocketIO=(server)=>{

    const io = new Server(server,{cors:{origin:"*"}});

    console.log("Socket.IO initialized");
    io.on("connection",(socket)=>{
        console.log("Client connected:",socket.id);

        socket.on("addUser",async(userData)=>{
            try{
                console.log("addUser event received",userData);

                const user =await User.create({
                    name:userData.name,
                    email:userData.email,
                    password:userData.password
                });
                console.log("user saved:",user._id);


                io.emit("userAdded",{
                    name:user.name,
                    email:user.email
                });

                
            }catch(error){
                console.error("error saving user :",error.message);
                socket.emit("errorMessage",error.message);
            }
        });
        
        socket.on("disconnect",()=>{
            console.log("client disconnected:",socket.id);
            
        });
    })
 return io;   
};

module.exports=initSocketIO;