import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import Loader from '../components/Loader'
import Error from '../components/Error'

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') // This gets the "Batman" out of ?q=Batman
  
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NzU5YzA0MWUxYWU4YzRlMDc2ZWRjOWQxZWJhMjg4YiIsIm5iZiI6MTc3NDcxNDQ4Ny4zOTM5OTk4LCJzdWIiOiI2OWM3ZmU3N2Q5MjM0MDMzYmNjODBkMmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vkQpj4TDuVnx3jb5TThS_P_c9Hobwx2ZajZJQlsLpwg'

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) return

      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`
        }
      }

      try {
        setIsLoading(true)
        // TMDB Search endpoint
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`, 
          options
        )
        
        if (!response.ok) throw new Error('Search failed')
        
        const data = await response.json()
        setMovies(data.results)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSearchResults()
  }, [query]) // Re-run the search whenever the 'query' in the URL changes

  if (isLoading) return <Loader />
  if (error) return <Error message={error} />

  return (
    <div className="home-container">
      <div className="home-hero">
        <h2>Results for "{query}"</h2>
        <p>Found {movies.length} movies in the vault.</p>
      </div>
      
      {movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center' }}>No movies found. Try another search!</p>
      )}
    </div>
  )
}

export default SearchResults