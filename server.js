require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/db.js");

// Source - https://stackoverflow.com/a/79875907
// Posted by Sudarsan Sarkar, modified by community. See post 'Timeline' for change history
// Retrieved 2026-06-27, License - CC BY-SA 4.0

const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "1.0.0.1"]);

connectToDB();

app.listen(3000, () => {
  console.log("Server Started at port : ", 3000);
});
