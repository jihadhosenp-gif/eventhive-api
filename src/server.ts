
import app from "./app.js";
import { pool } from "./config/db.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pool.query("SELECT 1");

    console.log("Database connected successfully!");

    app.listen(PORT, () => {
      console.log(`EventHive Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect Database:", error);
    process.exit(1);
  }
}

startServer();
