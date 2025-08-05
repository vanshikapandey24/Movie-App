import React, { useState } from 'react';
import axios from 'axios';

const apiKey = 'f8507562';

export default function Lookup() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const search = async () => {
    if (!query) return;
    const res = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&type=movie`);
    if (res.data.Search) {
      setResults(res.data.Search);
    } else {
      setResults([]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Lookup Page</h1>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies..." />
      <button onClick={search}>Search</button>

      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {results.map(movie => (
          <div key={movie.imdbID} style={{ width: 180, cursor: 'pointer' }}
               onClick={() => window.open(`/movie.html?imdbID=${movie.imdbID}`, '_blank')}>
            <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150x225?text=No+Image'} alt={movie.Title} style={{ width: '100%' }} />
            <h3>{movie.Title}</h3>
            <p>Year: {movie.Year}</p>
          </div>
        ))}
      </div>
      <button onClick={() => window.open('/home.html', '_blank')}>Back to Home</button>
    </div>
  );
}
