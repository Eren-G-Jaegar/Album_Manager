import router from "./src/routes/album.route.js";
import cors from "cors";
import express from "express";
import { connectDB } from "./src/db/connectDB.js";

const app = express();

connectDB()
  .then(() => {
    app.listen(5500, () => {
      console.log(`App is running on Server : 5500.`);
    });
  })
  .catch((err) => console.log(`Error occurred in app.js : ${err}`));

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(router);
