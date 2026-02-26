import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    albumName: String,
    artist: String,
    genre: String,
    coverImage: String,
  },
  { timestamps: true },
);

export const Album = mongoose.model("Album", albumSchema);
