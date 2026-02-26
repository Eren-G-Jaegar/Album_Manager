import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddAlbum = () => {
  const [album, setAlbum] = useState({
    albumName: "",
    artist: "",
    genre: "",
    coverImage: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5500/addAlbum", album)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div className="container m-5">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col p-4 border shadow-lg rounded-5">
            <form onSubmit={handleSubmit}>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e) => setAlbum({ ...album, albumName: e.target.value })}
                />
                <label htmlFor="formId1">Album Name</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId2"
                  id="formId2"
                  placeholder=""
                  onChange={(e) => setAlbum({ ...album, artist: e.target.value })}
                />
                <label htmlFor="formId2">Artist</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId3"
                  id="formId3"
                  placeholder=""
                  onChange={(e) => setAlbum({ ...album, genre: e.target.value })}
                />
                <label htmlFor="formId3">Genre</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId4"
                  id="formId4"
                  placeholder=""
                  onChange={(e) => setAlbum({ ...album, coverImage: e.target.value })}
                />
                <label htmlFor="formId4">Cover Image</label>
              </div>
              <button type="submit" className="btn btn-primary">
                Add Album
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddAlbum;

