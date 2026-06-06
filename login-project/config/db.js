import mongoose from "mongoose";
import dns from "dns";

const connectDB = async () => {
  try {
    // If using an SRV connection string, override DNS servers to prevent querySrv ECONNREFUSED issues on certain network/ISP configs
    if (process.env.MONGO_URI && process.env.MONGO_URI.startsWith("mongodb+srv://")) {
      try {
        dns.setServers(["8.8.8.8", "8.8.4.4"]);
      } catch (dnsErr) {
        console.warn("Could not override DNS servers:", dnsErr.message);
      }
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    console.error('Continuing without MongoDB — set a valid MONGO_URI or start MongoDB to enable DB features.');
  }
};

export default connectDB;
