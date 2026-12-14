import { Search } from 'lucide-react'
import { NavLink } from 'react-router'

const Navbar = () => {
  const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
    `nav-link${isActive ? ' active' : ''}`

  return (
    <nav className="cinema-navbar" aria-label="Main navigation">
      <NavLink className="brand-wrap" to="/" aria-label="BookIT home">
        <div className="brand-mark">B</div>
        <span className="brand-name">BookIT</span>
      </NavLink>

      <div className="nav-links" aria-label="Primary menu">
        <NavLink to="/" end className={getNavLinkClassName}>
          Home
        </NavLink>
        <NavLink to="/movies" className={getNavLinkClassName}>
          Movies
        </NavLink>
        <NavLink to="/venues" className={getNavLinkClassName}>
          Venues
        </NavLink>
        <NavLink to="/events" className={getNavLinkClassName}>
          Events
        </NavLink>
        <NavLink to="/offers" className={getNavLinkClassName}>
          Offers
        </NavLink>
      </div>

      <div className="nav-actions">
        <label className="search-field" aria-label="Search movies">
          <Search size={16} strokeWidth={2.4} />
          <input type="text" placeholder="Search movies..." />
        </label>

        <NavLink to="/sign-in" className="ghost-btn">
          Sign in
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar