import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  const [albums, setAlbums] = useState([]);
  const [specificGenre, setSpecificGenre] = useState("All");

  useEffect(() => {
    axios
      .post("http://localhost:5500/")
      .then((res) => setAlbums(res.data))
      .catch((error) => console.log(error));
  }, []);

  // Get unique genres from albums
  const uniqueGenres = ["All", ...new Set(albums.map((album) => album.genre))];

  // Filter albums based on selected genre
  const filteredAlbums =
    specificGenre === "All" ? albums : (
      albums.filter((album) => album.genre === specificGenre)
    );

  return (
    <>
      <div className="container m-4 p-3">
        <div className="mb-4">
          <h5 className="mb-3">Filter by Genre:</h5>
          <div className="btn-group ">
            {uniqueGenres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={`btn ${
                  specificGenre === genre ? "btn-primary" : (
                    "btn-outline-primary"
                  )
                }`}
                onClick={() => setSpecificGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
        <div className="row justify-content-center align-items-center g-2">
          {filteredAlbums.map((album) => (
            <div className="col d-flex justify-content-center p-3 shadow-lg border rounded-5">
              <div className="card" style={{ width: "200px" }}>
                <img
                  className="card-img-top"
                  style={{
                    height: "200px",
                    width: "100%",
                  }}
                  src={album.coverImage}
                  alt={album.albumName}
                />
                <div className="card-body">
                  <h4 className="card-title">{album.albumName}</h4>
                  <p className="card-text">Artist : {album.artist}</p>
                  <p className="card-text">Genre : {album.genre}</p>
                  <NavLink
                    name=""
                    id=""
                    className="btn btn-primary"
                    to={`/${album._id}`}
                    role="button"
                  >
                    Read More
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
