import express from "express";
import {
  addAlbum,
  deisplaySingleAlbum,
  deleteAlbum,
  displayAllAlbums,
  updateAlbum,
} from "../controllers/album.controller.js";

const router = express.Router();

router.post("/addAlbum", addAlbum);
router.post("/", displayAllAlbums);
router.put("/update/:id", updateAlbum);
router.post("/:id", deisplaySingleAlbum);
router.delete("/:id", deleteAlbum);

export default router;
