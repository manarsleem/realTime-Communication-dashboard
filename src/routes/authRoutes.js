const express=require("express");
const router=express.Router()


const {getUsers,addUser}=require("../controllers/userControllers")
const{addUser_websocket}=require("../controllers/userControllers_WebSocket")

router.get("/get-users",getUsers);
router.post("/add-user",addUser);
router.post("/add-user-websocket",addUser_websocket);

module.exports = router;