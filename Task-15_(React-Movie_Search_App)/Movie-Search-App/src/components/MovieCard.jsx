import { useEffect, useState } from "react";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: '#ffffff',
    color: '#000000',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
};

function MovieCard({ movie }) {
    const [details, setDetails] = useState(null);

    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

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
            <img onClick={handleOpen} src={details.Poster !== "N/A" ? details.Poster : "https://placehold.co/300x450?text=No+Poster"} className="card-img-top" alt={details.Title} onError={(e) => {e.target.src = "https://placehold.co/300x450?text=No+Poster";}} />
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box className="bg-dark text-light" sx={style}>
                    <div className="card-body">
                        <h5 className="card-title text-warning fw-bold mb-4 text-center">{details.Title}</h5>
                        <p><b className="text-secondary">Release Year:</b> {details.Year}</p>
                        <p><b className="text-secondary">Rating:</b> {details.imdbRating} ⭐</p>
                        <p className="mb-1"><b className="text-secondary">Plot:</b></p>
                        <p>{details.Plot}</p>
                    </div>
                    <div className="d-flex justify-content-center">
                        <Button variant="contained" onClick={handleClose} sx={{ mt: 3 }}>
                            Close
                        </Button>
                    </div>
                </Box>
            </Modal>
        </div>
    )
}

export default MovieCard
