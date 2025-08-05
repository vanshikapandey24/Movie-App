import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';


function App() {
  const [theme, setTheme] = useState('grey');
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const apiKey = 'f8507562'; // Your API key here

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const searchMovies = async () => {
    if (!query) return;
    try {
      const { data } = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&type=movie`);
      if (data.Search) {
        const detailed = await Promise.all(
          data.Search.map(m =>
            axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&i=${m.imdbID}&plot=short`)
              .then(res => res.data)
          )
        );
        setMovies(detailed.filter(m => m.imdbRating && m.imdbRating !== 'N/A'));
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      setMovies([]);
    }
  };

  useEffect(() => {
    const fetchDefaultMovies = async () => {
      const titles = [
        "Inception",
        "The Dark Knight",
        "Interstellar",
        "The Matrix",
        "Pulp Fiction",
        "Fight Club",
        "Forrest Gump"
      ];
      try {
        const results = await Promise.all(
          titles.map(title =>
            axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&t=${title}`)
              .then(res => res.data)
          )
        );
        setMovies(results.filter(m => m.Response !== 'False'));
      } catch (error) {
        console.error('Error fetching default movies:', error);
      }
    };

    fetchDefaultMovies();
  }, []);

  return (
    <div className="App">
      <header>
        <h1>🎬 Movie Finder</h1>
        <button onClick={toggleTheme} className="theme-toggle-btn">
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </header>

      <main>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && searchMovies()}
          />
          <button onClick={searchMovies}>Search</button>
        </div>

        <div className="movies-grid">
          {movies.length === 0 && <p>No movies found.</p>}
          {movies.map(movie => (
            <div key={movie.imdbID} className="movie-card">
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150x225?text=No+Image'}
                alt={movie.Title}
                className="movie-poster"
              />
              <div className="movie-info">
                <h3 className="movie-title">{movie.Title}</h3>
                <p className="movie-rating">
                  <span className="star">⭐</span> {movie.imdbRating || 'N/A'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
