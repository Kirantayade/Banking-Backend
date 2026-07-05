const mongoose = require("mongoose");

function connectToDB() {
  console.log(process.env.MONGO_URI);
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("server is connected to DB");
    })
    .catch((err) => {
      console.log("Error connecting to Db", err);
      process.exit(1);
    });
}

module.exports = connectToDB;
