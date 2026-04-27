const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://yt:VwHdn8s6XQJ4JrZj@yt-complete-backend.rnizaob.mongodb.net/halley",
  );
  console.log("Connect to DB");
}
module.exports = connectDB;
