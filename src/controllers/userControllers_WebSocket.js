const User = require("../model/user");
const { broadcast } = require("../../WS/wsServer");

exports.addUser_websocket = async (req, res) => {
  const user = await User.create(req.body);

  console.log(" User added,sending WebSocket event ");

  // this works now
  broadcast({
    type: "user_add",
    payload: {
      name: user.name,
      email: user.email,
    },
  });
  res.status(201).json(user);
};
