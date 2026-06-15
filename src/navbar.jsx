import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="lux-nav">
        <Link to="/" className="brand">
          <img src="/logo.png" className="brand-logo" alt="Mehra & Associates logo" />
          <span>
            <strong>Mehra & Associates</strong>
            <small>Chartered Accountants</small>
          </span>
        </Link>

        <div className="nav-menu">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact" className="book-link">
            Book Call <ArrowUpRight size={16} />
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar