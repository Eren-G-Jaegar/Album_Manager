import mongoose from "mongoose";
import { Album } from "../models/album.model.js";

//  Adding an Album to DB
const addAlbum = async (req, res) => {
  const album = new Album(req.body);
  await album.save();

  if (!album) {
    res.status(404).json({ message: "Cannot add album" });
  } else {
    res.status(200).json({ message: "Album added SUCCESSFULLY!!!", album });
  }
};

//  Displaying all Albums
const displayAllAlbums = async (req, res) => {
  const albums = await Album.find();

  if (!albums) {
    res.status(404).json({ message: "NO album available" });
  } else {
    res.status(200).json(albums);
  }
};

//  Display single Album
const deisplaySingleAlbum = async (req, res) => {
  const album = await Album.findById(req.params.id);

  if (!album) {
    res.status(404).json({ message: "Cannot find Album" });
  } else {
    res.status(200).json(album);
  }
};

//  Update an Album
const updateAlbum = async (req, res) => {
  const album = await Album.findByIdAndUpdate(req.params.id, req.body);

  res.status(200).json({ message: "Album updated SUCCESSFULLY!!!" });
};

//  Deleting an Album
const deleteAlbum = async (req, res) => {
  await Album.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Album deleted SUCCESSFULLY!!!" });
};

export {
  addAlbum,
  displayAllAlbums,
  deisplaySingleAlbum,
  updateAlbum,
  deleteAlbum,
};
