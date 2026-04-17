import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/csm-marketplace";

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`
╔════════════════════════════════════════╗
║  MongoDB Connection Successful          ║
║  Database: ${conn.connection.name.padEnd(25)} ║
║  Host: ${conn.connection.host.padEnd(30)}║
║  Port: ${conn.connection.port}                          ║
╚════════════════════════════════════════╝
    `);

    return conn;
  } catch (error) {
    console.error(`
╔════════════════════════════════════════╗
║  MongoDB Connection Failed              ║
║  Error: ${error.message.substring(0, 30).padEnd(30)} ║
╚════════════════════════════════════════╝
    `);

    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
