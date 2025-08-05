import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const apiKey = 'f8507562';

const top20Titles = [
  "The Shawshank Redemption", "The Godfather", "The Dark Knight", "The Godfather: Part II",
  "12 Angry Men", "Schindler's List", "The Lord of the Rings: The Return of the King",
  "Pulp Fiction", "The Good, the Bad and the Ugly", "Forrest Gump",
  "Fight Club", "Inception", "The Lord of the Rings: The Fellowship of the Ring",
  "Star Wars: Episode V - The Empire Strikes Back", "The Matrix", "Goodfellas",
  "One Flew Over the Cuckoo's Nest", "Se7en", "Seven Samurai", "Interstellar"
];

export default function Home() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      const results = await Promise.all(
        top20Titles.map(title =>
          axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(title)}`)
            .then(res => res.data)
            .catch(err => null)
        )
      );
      setMovies(results.filter(m => m && m.Response !== 'False'));
    };

    fetchMovies();
  }, []);

  return (
    <div>
        

      <h2 style={{ textAlign: 'center', margin: '1rem 0' }}>🔥 Top 20 Movies</h2>
      <div className="movies-grid">
        {movies.map(movie => (
          <div
            key={movie.imdbID}
            className="movie-card"
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150x225?text=No+Image'}
              alt={movie.Title}
            />
            <div className="movie-info">
              <h3>{movie.Title}</h3>
              <p>⭐ {movie.imdbRating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
