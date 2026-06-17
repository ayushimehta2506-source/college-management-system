import "./config/db.js";
import dns from "dns";
import mongoose from "mongoose";

// Force the Node process to use Google DNS for SRV lookups
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Connect normally
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection error", err));

export default mongoose;