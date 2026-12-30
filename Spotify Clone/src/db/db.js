const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectdb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database connected successfully!!");
  } catch (err) {
    console.log("Database connection error:", err.message);
    throw err;
  }
}

module.exports = connectdb;
