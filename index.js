const WebSocket = require("ws");
const keepAlive = require("./keep_alive.js");
keepAlive();

function connect() {
  const ws = new WebSocket("wss://gateway.discord.gg/?v=10&encoding=json");
  let interval = null;

  ws.on("open", () => {
    ws.send(JSON.stringify({
      op: 2,
      d: {
        token: process.env.TOKEN,
        properties: { os: "Windows", browser: "Chrome", device: "" },
        presence: {
          status: "dnd",
          afk: false,
          activities: [{
            name: "Aimlabs",
            type: 0,
            application_id: "506950362461110273",
            timestamps: { start: 1766087760000 }
          }]
        }
      }
    }));
  });

  ws.on("message", (data) => {
    const payload = JSON.parse(data);
    if (payload.op === 10) {
      interval = setInterval(() => {
        ws.send(JSON.stringify({ op: 1, d: null }));
      }, payload.d.heartbeat_interval);
    }
    if (payload.t === "READY") {
      console.log("Connected to Discord as " + payload.d.user.username);
    }
  });

  ws.on("close", (code) => {
    console.log("Disconnected with code:", code);
    clearInterval(interval);
    setTimeout(connect, 5000);
  });
}

connect();
