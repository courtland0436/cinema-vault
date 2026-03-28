import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Loader from '../components/Loader'
import Error from '../components/Error'
// Import your custom icon assets
import starIcon from '../assets/icon-star.svg'
import calendarIcon from '../assets/icon-calendar.svg'
import clockIcon from '../assets/icon-clock.svg'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NzU5YzA0MWUxYWU4YzRlMDc2ZWRjOWQxZWJhMjg4YiIsIm5iZiI6MTc3NDcxNDQ4Ny4zOTM5OTk4LCJzdWIiOiI2OWM3ZmU3N2Q5MjM0MDMzYmNjODBkMmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vkQpj4TDuVnx3jb5TThS_P_c9Hobwx2ZajZJQlsLpwg'

  useEffect(() => {
    const fetchMovieDetail = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`
        }
      }

      try {
        setIsLoading(true)
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
        if (!response.ok) throw new Error('Could not find movie details')
        
        const data = await response.json()
        setMovie(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMovieDetail()
  }, [id])

  if (isLoading) return <Loader />
  if (error) return <Error message={error} />

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`

  return (
    <div className="movie-detail-page">
      <Link to="/" className="back-btn">← Back to Vault</Link>
      
      <div className="detail-hero" style={{ backgroundImage: `url(${backdropUrl})` }}>
        <div className="overlay">
          <div className="detail-content">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className="text-info">
              <h1>{movie.title}</h1>
              <p className="tagline"><em>{movie.tagline}</em></p>
              
              <div className="stats">
                <div className="stat-item">
                  <img src={starIcon} alt="Rating" className="stat-icon" />
                  <span>{movie.vote_average.toFixed(1)}</span>
                </div>
                <div className="stat-item">
                  <img src={calendarIcon} alt="Release Date" className="stat-icon" />
                  <span>{movie.release_date}</span>
                </div>
                <div className="stat-item">
                  <img src={clockIcon} alt="Runtime" className="stat-icon" />
                  <span>{movie.runtime} min</span>
                </div>
              </div>

              <h3>Overview</h3>
              <p>{movie.overview}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail