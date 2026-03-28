import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard'
import Loader from '../components/Loader'
import Error from '../components/Error'

function Home() {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // This is your v4 Read Access Token
  const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NzU5YzA0MWUxYWU4YzRlMDc2ZWRjOWQxZWJhMjg4YiIsIm5iZiI6MTc3NDcxNDQ4Ny4zOTM5OTk4LCJzdWIiOiI2OWM3ZmU3N2Q5MjM0MDMzYmNjODBkMmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vkQpj4TDuVnx3jb5TThS_P_c9Hobwx2ZajZJQlsLpwg';

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`
        }
      };

      try {
        setIsLoading(true);
        const response = await fetch('https://api.themoviedb.org/3/trending/movie/week?language=en-US', options);
        
        if (!response.ok) throw new Error('Failed to fetch trending movies');
        
        const data = await response.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  if (isLoading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    <div className="home-container">
      <div className="home-hero">
        <h2>Trending Now</h2>
        <p>Curated selections from the global vault.</p>
      </div>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;