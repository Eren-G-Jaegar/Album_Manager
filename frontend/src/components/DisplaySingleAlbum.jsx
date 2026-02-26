import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

const DisplaySingleAlbum = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post(`http://localhost:5500/${id}`)
      .then((res) => setAlbum(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = () => {
    axios
      .delete(`http://localhost:5500/${id}`)
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div className="container">
        <div className="row justify-content-center align-items-center g-2">
          <div className="col">
            <div className="card">
              <img className="card-img-top" style={{width:"200px"}} src={album.coverImage} alt="Title"/>
              <div className="card-body">
                <h4 className="card-title">{album.Artist}</h4>
                <p className="card-text">{album.genre}</p>
                <NavLink
                  name=""
                  id=""
                  className="btn btn-warning mx-2"
                  to={`/update/${id}`}
                  role="button"
                >
                  Edit Blog
                </NavLink>
                <button
                  type="button"
                  className="btn btn-danger mx-2"
                  onClick={handleDelete}
                >
                  Delete
                </button>
                <NavLink
                  name=""
                  id=""
                  className="btn btn-secondary mx-2"
                  to="/"
                  role="button"
                >
                  Back
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DisplaySingleAlbum;
