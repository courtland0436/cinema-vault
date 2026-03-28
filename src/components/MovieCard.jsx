import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const posterBaseUrl = "https://image.tmdb.org/t/p/w500"
  
  // Using placehold.co with colors that match your Cinema Vault theme (#1a1d23)
  const placeholderImage = "https://placehold.co/500x750/1a1d23/ffffff?text=No+Poster+Available"

  const handleImageError = (e) => {
    e.target.src = placeholderImage
  }

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img 
        src={movie.poster_path ? `${posterBaseUrl}${movie.poster_path}` : placeholderImage} 
        alt={movie.title} 
        onError={handleImageError}
      />
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <span className="release-year">
          {movie.release_date ? movie.release_date.split('-')[0] : 'TBA'}
        </span>
      </div>
    </Link>
  )
}

export default MovieCard