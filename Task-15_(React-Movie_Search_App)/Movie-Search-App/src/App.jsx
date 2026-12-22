import './App.css'
import { useState } from "react";
import MovieSearchBar from "./components/MovieSearchBar";
import MovieList from "./components/MovieList";

function App() {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    const searchMovie = async (movieName) => {
        try {
            setError("");
            setMovies([]);

            const response = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=f28eabc0`);
            const data = await response.json();
            // console.log(data);
            
            if(data.Response === "True") {
                setMovies(data.Search);
            }else {
                setError("Movie not found");
            }

        }catch(error) {
            setError("Something went wrong!");
        }
    };

    return (
        <div className="container my-5">
            <div className='d-flex justify-content-center align-items-center gap-3'>
              <img id='logoImg' src="https://play-lh.googleusercontent.com/87BH6EsuEmSIOtn03ttv3_vejIcZa5u2_qbGEaa2nHjIrpzsTtP9_HmTZRivIqJM9Fa3Y6-iSEFF0i56g-A3hTo=s0-br30" alt="Logo" />
              <h1 className="text-warning fw-bolder">movieFinder</h1>
            </div>
            <h5 className='text-center mb-5 text-secondary'>Your Perfect Movie Details Finder App!</h5>
            <MovieSearchBar searchMovie={searchMovie} />
            {error && <h4 className="text-center text-danger mt-5">{error}</h4>}
            <MovieList movies={movies} />
        </div>
    )
}

export default App;
