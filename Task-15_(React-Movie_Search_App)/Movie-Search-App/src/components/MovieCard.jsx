
import { useEffect, useState } from "react";

function MovieCard({ movie }) {
    const [details, setDetails] = useState(null);

    useEffect(() => {
        const getMovieDetails = async () => {
            const response = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=f28eabc0`);
            const data = await response.json();
            // console.log(data);
            
            if (data.Response === "True") {
                setDetails(data);
            }
        };
        getMovieDetails();
    }, [movie.imdbID]);

    if (!details) {
        return <p>Loading...</p>;
    }

    return (
        <div className="card h-100 shadow bg-dark text-light">
            <img src={details.Poster !== "N/A" ? details.Poster : "https://placehold.co/300x450?text=No+Poster"} className="card-img-top" alt={details.Title} onError={(e) => {e.target.src = "https://placehold.co/300x450?text=No+Poster";}} />
            <div className="card-body">
                <h5 className="card-title text-warning fw-bold">{details.Title}</h5>
                <p><b className="text-secondary">Release Year:</b> {details.Year}</p>
                <p><b className="text-secondary">Rating:</b> {details.imdbRating} ⭐</p>
                <p className="mb-1"><b className="text-secondary">Plot:</b></p>
                <p>{details.Plot}</p>
            </div>
        </div>
    )
}

export default MovieCard
