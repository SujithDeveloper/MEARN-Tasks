
import './App.css'
import { useState } from "react";
import MovieSearchBar from "./components/MovieSearchBar";
import MovieList from "./components/MovieList";

function App() {

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const searchMovie = async (movieName) => {
        try {
            setError("");
            setMovies([]);
            setSearched(true);

            const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&apikey=f28eabc0`);
            const data = await response.json();

            if (data.Response === "True") {
                setMovies(data.Search);
            } else {
                setError("Movie not found. Try another movie name!");
            }

        } catch (error) {
            setError("Something went wrong! Please try again.");
        }
    };

    const faqs = [
        {
            question: "What is movieFinder?",
            answer: "movieFinder is a movie search application that helps you discover movies and explore their basic information using a simple search."
        },
        {
            question: "How can I search for a movie?",
            answer: "Enter your favourite movie name in the search bar and click the search button. The application will display matching movie results."
        },
        {
            question: "Where does movieFinder get movie information?",
            answer: "movieFinder uses the OMDb API (Open Movie Database) to retrieve movie information and search results."
        },
        {
            question: "Can I search for old movies?",
            answer: "Yes! You can search for both classic and recently released movies available in the OMDb database."
        },
        {
            question: "Is movieFinder free to use?",
            answer: "Yes, you can use movieFinder to search and explore movie information for free."
        }
    ];

    return (
        <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark py-3">
                <div className="container">
                    <a className="navbar-brand fw-bold fs-3 text-warning d-flex align-items-center" href="#">
                        <img id='logoImg' src="https://play-lh.googleusercontent.com/87BH6EsuEmSIOtn03ttv3_vejIcZa5u2_qbGEaa2nHjIrpzsTtP9_HmTZRivIqJM9Fa3Y6-iSEFF0i56g-A3hTo=s0-br30" alt="Logo" />
                        <h3 className="text-warning fw-bolder ms-3">movieFinder</h3>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarContent"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarContent">
                        <ul className="navbar-nav ms-auto gap-lg-4">
                            <li className="nav-item">
                                <a className="nav-link" href="#home">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#about">About</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#faq">FAQ</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="p-5">
                <div className="container text-center">
                    <h1 className="hero-title mt-4">
                        Discover Your Next <br />
                        <span>Favourite Movie</span>
                    </h1>
                    <p className="hero-description">
                        Explore movies, discover interesting titles and find
                        information about the movies you love.
                    </p>
                    <div className="search-container">
                        <MovieSearchBar searchMovie={searchMovie} />
                    </div>
                    <div className="hero-features mt-4">
                        <span>
                            <i className="fa-solid fa-magnifying-glass me-2"></i>
                            Easy Search
                        </span>
                        <span>
                            <i className="fa-solid fa-film me-2"></i>
                            Movie Discovery
                        </span>
                        <span>
                            <i className="fa-solid fa-database me-2"></i>
                            Movie Information
                        </span>
                    </div>
                </div>
            </section>

            {/* Movie Results */}
            <section className="results-section">
                <div className="container">
                    <div className="section-heading text-center mb-4">
                        <h2>
                            {searched ? "Search Results" : "Find Your Movie"}
                        </h2>
                        <p>Explore your favourite movies in one place.</p>
                    </div>
                    {error && (
                        <div className="alert alert-danger text-center">
                            <i className="fa-solid fa-circle-exclamation me-2"></i>
                            {error}
                        </div>
                    )}
                    <MovieList movies={movies} />
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="about-image">
                                <img
                                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900"
                                    alt="Movie theatre"
                                    className="img-fluid rounded-4"
                                />
                               
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <span className="section-label">ABOUT US</span>
                            <h2 className="about-title mt-3">
                                What is <span>movieFinder?</span>
                            </h2>
                            <p className="about-description">
                                movieFinder is a simple and user-friendly
                                movie search application designed for movie
                                lovers. It helps users explore movies and
                                discover information about different titles
                                with just a few clicks.
                            </p>
                            <p className="about-description">
                                Powered by the OMDb API, movieFinder makes
                                searching for movies easy and convenient.
                                Whether you love action, comedy, drama or
                                adventure, start exploring your next movie
                                here!
                            </p>
                            <div className="about-features">
                                <div className="about-feature">
                                    <i className="fa-solid fa-magnifying-glass"></i>
                                    <div>
                                        <h6>Simple Movie Search</h6>
                                        <p>Find movies quickly and easily.</p>
                                    </div>
                                </div>
                                <div className="about-feature">
                                    <i className="fa-solid fa-clapperboard"></i>
                                    <div>
                                        <h6>Explore Movies</h6>
                                        <p>Discover different movies and titles.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="faq-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">GOT QUESTIONS?</span>
                        <h2 className="faq-title mt-3">
                            Frequently Asked <span>Questions</span>
                        </h2>
                        <p className="text-secondary">
                            Everything you need to know about movieFinder.
                        </p>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <div className="accordion" id="faqAccordion">
                                {faqs.map((faq, index) => (
                                    <div
                                        className="accordion-item mb-3"
                                        key={index}
                                    >
                                        <h2 className="accordion-header">
                                            <button
                                                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#faq${index}`}
                                            >
                                                {faq.question}
                                            </button>
                                        </h2>
                                        <div
                                            id={`faq${index}`}
                                            className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                                            data-bs-parent="#faqAccordion"
                                        >
                                            <div className="accordion-body">
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer-section">
                <div className="container">
                    <div className="row gy-4">
                        <div className="col-lg-5">
                            <div className="d-flex align-items-center">
                                <img id='logoImg' src="https://play-lh.googleusercontent.com/87BH6EsuEmSIOtn03ttv3_vejIcZa5u2_qbGEaa2nHjIrpzsTtP9_HmTZRivIqJM9Fa3Y6-iSEFF0i56g-A3hTo=s0-br30" alt="Logo" />
                                <h3 className="text-warning fw-bolder ms-3">movieFinder</h3>
                            </div>
                            <p className="footer-description">
                                Your perfect movie discovery partner.
                                Search, explore and discover movies
                                that make your day!
                            </p>
                        </div>
                        <div className="col-lg-3 col-6">
                            <h5>Quick Links</h5>

                            <ul className="footer-links">
                                <li><a href="#home">Home</a></li>
                                <li><a href="#about">About Us</a></li>
                                <li><a href="#faq">FAQs</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-4 col-6">
                            <h5>Explore</h5>
                            <ul className="footer-links">
                                <li>Movie Search</li>
                                <li>Movie Discovery</li>
                                <li>Movie Information</li>
                            </ul>
                        </div>
                    </div>
                    <hr className="footer-divider" />
                    <div className="text-center">
                        <p className="mb-0">
                            © {new Date().getFullYear()} movieFinder. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default App;









// import './App.css'
// import { useState } from "react";
// import MovieSearchBar from "./components/MovieSearchBar";
// import MovieList from "./components/MovieList";

// function App() {
//     const [movies, setMovies] = useState([]);
//     const [error, setError] = useState("");

//     const searchMovie = async (movieName) => {
//         try {
//             setError("");
//             setMovies([]);

//             const response = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=f28eabc0`);
//             const data = await response.json();
//             // console.log(data);
            
//             if(data.Response === "True") {
//                 setMovies(data.Search);
//             }else {
//                 setError("Movie not found");
//             }

//         }catch(error) {
//             setError("Something went wrong!");
//         }
//     };

//     return (
//         <div className="container my-5">
//             <div className='d-flex justify-content-center align-items-center gap-3'>
//               <img id='logoImg' src="https://play-lh.googleusercontent.com/87BH6EsuEmSIOtn03ttv3_vejIcZa5u2_qbGEaa2nHjIrpzsTtP9_HmTZRivIqJM9Fa3Y6-iSEFF0i56g-A3hTo=s0-br30" alt="Logo" />
//               <h1 className="text-warning fw-bolder">movieFinder</h1>
//             </div>
//             <h5 className='text-center mb-5 text-secondary'>Your Perfect Movie Details Finder App!</h5>
//             <MovieSearchBar searchMovie={searchMovie} />
//             {error && <h4 className="text-center text-danger mt-5">{error}</h4>}
//             <MovieList movies={movies} />
//         </div>
//     )
// }

// export default App;
