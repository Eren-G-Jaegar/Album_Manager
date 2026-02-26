import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log(`----------------------------------`);

    console.log(`Attempting to connect to MONGODB...`);

    const conn = await mongoose.connect(
      `mongodb+srv://userName:passWord@cluster0.16pwqrk.mongodb.net/SDAC_BLOG_APP`,
    );

    console.log(`MongoDB SUCCESSFULLY connected!!!`);

    console.log(`Host : ${conn.connection.host}`);
    console.log(`DB name : ${conn.connection.name}`);

    console.log(`----------------------------------`);

    mongoose.connection.on("disconnected", () => {
      console.log(`MongoDB disconnected after initial connection.`);
    });

    mongoose.connection.on("error", (error) => {
      console.log(`MongoDb Error Occurred : ${error}`);
    });
  } catch (error) {
    console.log(`----------------------------------`);
    console.log(`MongoDB CONNECTION FAILED!!!`);

    console.log(`Error : ${error}`);
  }
};

// connectDB();
