const http = require("http");

const TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = "-1002130105540";

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/api/members") {
    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TOKEN}/getChatMemberCount?chat_id=${CHAT_ID}`
      );

      const data = await response.json();
      res.end(JSON.stringify(data));
    } catch (error) {
      res.end(JSON.stringify({ error: "Failed to fetch" }));
    }
  } else {
    res.end(JSON.stringify({ status: "MK TRADER 99 Online" }));
  }
});

server.listen(process.env.PORT || 3000);
