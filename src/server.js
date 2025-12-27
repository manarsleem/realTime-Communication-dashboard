// const helmet=require("helmet")
// const cookieParser=require("cookie-parser");
const express=require("express");
const cors=require("cors");
const dotenv=require("dotenv");
const connectDB=require("./config/db");
const path = require("path");
const http =require("http")
// const{initWebSocket}=require("../WS/wsServer.js");
// const initSocketIO = require("../WS/socketI_O.js");

dotenv.config();

connectDB();
//init express
const app=express();
app.use(express.json());
//cors
app.use(cors({origin:"https://localhost:3000",credentials:true}));

// to can reach public folder
app.use(express.static(path.join(__dirname, "../public")));

//routes
app.use("/api",require("./routes/authRoutes.js"))
// app.use("/api/add-users",require("./routes/authRoutes.js"))
//websocket
// const server =http.createServer(app);
// initWebSocket(server);
 //socket io 
 const initSocketIO=require("../WS/socketI_O.js")
 const server=http.createServer(app);
 initSocketIO(server);


//run port 
const PORT=process.env.PORT || 5000;
// app.listen(PORT,()=>console.log(`server run in port : ${PORT}`)
// )
server.listen(PORT,()=> console.log(`Server running on port ${PORT}`)
)