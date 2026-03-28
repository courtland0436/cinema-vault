import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoSvg from '../assets/Logo_CinemaVault.svg'

function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${query}`)
      setQuery('')
    }
  }

  return (
    <nav className="navbar">
      {/* Removed the <span> to let your custom logo shine alone */}
      <Link to="/" className="logo-link">
        <img src={logoSvg} alt="Cinema Vault" className="nav-logo" />
      </Link>
      
      <form className="search-form" onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Search movies..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar