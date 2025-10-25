import React, { useEffect, useState } from "react";
import "./Movie.css"

const Movie = () => {

  const [input, setinput] = useState("");
  const [movies, setMovies] = useState([]);
  const [imgload, setimgload] = useState(false);

  const apiKey = "8c0d3728704267a81138bc9cf40cb811";

  const Fetchapi = async (name) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${name}`);
      const data = await response.json();
      setMovies(data.results);
    } catch (error) {
      console.log("Failed to fetch:", error);
    }
  };

  function btn(){
        console.log(input);
        Fetchapi(input);
        setinput("")
      }

  useEffect(() => {
    Fetchapi("avatar");
  }, []);

  return (
    <div>

    <div className="search">
        <input onChange={(e) => setinput(e.target.value)} value={input} type='text' placeholder='search movie...'/>
        <button onClick={btn}>Search</button>
      </div>

      <hr/>


      <h1>Popular Movies</h1>

      <ul className="container">
        
        {movies.map((movie) => (
          <li key={movie.id} className="movie">
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
              onError={(e)=>{
                e.currentTarget.parentElement.style.display = "none";
              }}
            />
            <h2>{movie.title.slice(0,30)}...</h2>
          </li>
        ))}
        
      </ul>
    </div>
  );


};


export default Movie;

