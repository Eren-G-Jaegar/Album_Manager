import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const UpdateAlbum = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState({
    albumName: "",
    artist: "",
    genre: "",
    coverImage: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post(`http://localhost:5500/${id}`)
      .then((res) => setAlbum(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5500/update/${id}`, album)
      .then((res) => navigate(`/${id}`))
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div className="container m-5">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col border shadow-lg rounded-5 p-5">
            <form onSubmit={handleSubmit}>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e) =>
                    setAlbum({ ...album, albumName: e.target.value })
                  }
                />
                <label for="formId1">Album Name</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e) =>
                    setAlbum({ ...album, artist: e.target.value })
                  }
                />
                <label for="formId1">Artist</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e) =>
                    setAlbum({ ...album, genre: e.target.value })
                  }
                />
                <label for="formId1">Genre</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e) =>
                    setAlbum({ ...album, coverImage: e.target.value })
                  }
                />
                <label for="formId1">CoverImage</label>
              </div>

              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateAlbum;
