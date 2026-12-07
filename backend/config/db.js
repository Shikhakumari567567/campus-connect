// import mongoose from "mongoose";

// export default async function connectDB() {
//   if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing");
//   await mongoose.connect(process.env.MONGODB_URI);
//   console.log("MongoDB connected");
// }











import mongoose from "mongoose";

export default async function connectDB() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from .env");
    }

    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully!");

  } catch (error) {
    console.error("MongoDB Connection Failed!");
    console.error("Error Name:", error.name);
    console.error("Error Code:", error.code);
    console.error("Error Message:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("Server:", address);
        console.log("Server Type:", server.type);
        console.log("Server Error:", server.error?.message);
      }
    }

    throw error;
  }
}
