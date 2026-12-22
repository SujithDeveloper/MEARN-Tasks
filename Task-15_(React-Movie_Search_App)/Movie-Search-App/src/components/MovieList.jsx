
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
    return (
        <div className="row mt-5">
            {movies.map((movie) => (
                <div className="col-md-4 col-lg-3 mb-4" key={movie.imdbID} >
                    <MovieCard movie={movie} />
                </div>
            ))}
        </div>
    )
}

export default MovieList
