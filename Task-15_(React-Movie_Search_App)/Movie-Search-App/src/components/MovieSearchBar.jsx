
import { useState } from "react";

function MovieSearchBar({ searchMovie }) {

    const [movieName, setMovieName] = useState("");

    const handleSearch = () => {
        if (movieName.trim() !== "") {
            searchMovie(movieName.trim());
        }
    };

    return (
        <div className="d-flex gap-3 justify-content-center">
            <input type="text" className="form-control bg-dark text-light p-2 border-secondary w-50" placeholder="Enter movie name" value={movieName} onChange={(e) => setMovieName(e.target.value)} />
            <button className="btn btn-warning fw-bold" onClick={handleSearch}>Search</button>
        </div>
    )
}

export default MovieSearchBar
