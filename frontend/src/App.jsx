import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddAlbum from "./components/AddAlbum";
import DisplaySingleAlbum from "./components/DisplaySingleAlbum";
import UpdateAlbum from "./components/UpdateAlbum";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addAlbum" element={<AddAlbum />} />
          <Route path="/:id" element={<DisplaySingleAlbum />} />
          <Route path="/update/:id" element={<UpdateAlbum />} />

        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
