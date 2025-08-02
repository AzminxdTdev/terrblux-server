// ✅ Simple serveur WebSocket pour Terrblux.io
// 📦 Nécessite: npm install ws express

const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", function connection(ws) {
  console.log("✅ Nouveau joueur connecté");
  clients.push(ws);

  ws.on("message", function incoming(message) {
    // 🔁 Broadcast à tous les autres joueurs
    for (let client of clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    }
  });

  ws.on("close", function () {
    console.log("❌ Joueur déconnecté");
    clients = clients.filter((c) => c !== ws);
  });
});

// 🌐 Page simple de test HTTP
app.get("/", (req, res) => {
  res.send("🌍 Serveur WebSocket Terrblux actif !");
});

// 🚀 Lancer le serveur sur le port fourni ou 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("🟢 Serveur en ligne sur port " + PORT);
});
