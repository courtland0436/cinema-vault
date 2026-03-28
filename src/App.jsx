import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import SearchResults from './pages/SearchResults'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        {/* Your Navbar stays here so it shows up on every page */}
        <Navbar />

        <main>
          <Routes>
            {/* The default landing page */}
            <Route path="/" element={<Home />} />
            
            {/* Dynamic route for specific movies */}
            <Route path="/movie/:id" element={<MovieDetail />} />
            
            {/* The search results page */}
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </main>

        <footer>
          <p>&copy; 2026 Cinema Vault Project</p>
        </footer>
      </div>
    </Router>
  )
}

export default App