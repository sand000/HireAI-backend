import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const db = await mongoose.connect(process.env.MONGO_URL as string);
    console.log("db connected");
  } catch (error) {
    console.log("Error connecting DB", error);
    process.exit(1);
  }
};
export default connectDb;
