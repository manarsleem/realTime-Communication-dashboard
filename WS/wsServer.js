const WebSocket = require("ws");

let clients = [];

const broadcast = (data) => {
  console.log("📢 Broadcasting:", data);

  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};

const initWebSocket = (server) => {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("🟢 WebSocket client connected");
    clients.push(ws);

    ws.on("close", () => {
      clients = clients.filter(c => c !== ws);
      console.log("🔴 WebSocket client disconnected");
    });
  });
};

// ✅ EXPORT AS OBJECT
module.exports = {
  initWebSocket,
  broadcast
};