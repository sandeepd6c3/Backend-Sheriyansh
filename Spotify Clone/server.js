require("dotenv").config();

const app = require("./src/app");
const connectdb = require("./src/db/db");

async function startServer() {
  try {
    await connectdb();

    app.listen(3000, "127.0.0.1", () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
