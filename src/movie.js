import React, { useEffect, useState } from 'react';
import axios from 'axios';



export default function Movie() {
  const [movie, setMovie] = useState(null);
  const imdbID = new URLSearchParams(window.location.search).get('imdbID');

  useEffect(() => {
    if (!imdbID) return;
    async function fetchMovie() {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`);
      setMovie(res.data);
    }
    fetchMovie();
  }, [imdbID]);

  if (!movie) return <p>Loading...</p>;
  if (movie.Response === 'False') return <p>Movie not found.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'} alt={movie.Title} />
      <p><strong>Rating:</strong> ⭐ {movie.imdbRating}</p>
      <p><strong>Released:</strong> {movie.Released}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <button onClick={() => window.open('/home.html', '_blank')}>Back to Home</button>
      <button onClick={() => window.open('/lookup.html', '_blank')}>Go to Lookup</button>
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const apiKey = 'f8507562';

export default function Movie() {
  const [movie, setMovie] = useState(null);
  const imdbID = new URLSearchParams(window.location.search).get('imdbID');

  useEffect(() => {
    if (!imdbID) return;
    async function fetchMovie() {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`);
      setMovie(res.data);
    }
    fetchMovie();
  }, [imdbID]);

  if (!movie) return <p>Loading...</p>;
  if (movie.Response === 'False') return <p>Movie not found.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'} alt={movie.Title} />
      <p><strong>Rating:</strong> ⭐ {movie.imdbRating}</p>
      <p><strong>Released:</strong> {movie.Released}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <button onClick={() => window.open('/home.html', '_blank')}>Back to Home</button>
      <button onClick={() => window.open('/lookup.html', '_blank')}>Go to Lookup</button>
    </div>
  );
}
