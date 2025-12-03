
const express = require("express");
const cors = require("cors");
const http = require("http"); // <-- Add this line
const WebSocket = require("ws"); // <-- Add this line


const app = express();
app.use(cors());
app.use(express.json({ limit: "500000000mb" }));
app.use(express.urlencoded({ limit: "500000000mb" }));

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("WebSocket client connected");

  // Example: push values every 2 seconds
  const interval = setInterval(() => {
    ws.send(JSON.stringify({ time: new Date().toISOString() }));
  }, 2000);

  ws.on("close", () => {
    clearInterval(interval);
    console.log("WebSocket client disconnected");
  });
});

server.listen(1000, () => {
  console.log("Server is running on port 1000");
});

app.get("/", (req, res) => {
  console.log('Hello World');

  res.send("<div style='color:red'>Hello World!</div>");
});

