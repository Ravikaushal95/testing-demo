
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="container-fluid">

        <Link className="navbar-brand-custom" to="/">
          <span className="brand-icon">
            <i className="bi bi-box-seam-fill"></i>
          </span>
          <span>PRODUCT<span className="brand-highlight">HUB</span></span>
        </Link>

        <div className="navbar-links">

          <NavLink to="/" className="custom-nav-link">
            <i className="bi bi-person-plus"></i>
            Register
          </NavLink>

          <NavLink to="/login" className="custom-nav-link">
            <i className="bi bi-box-arrow-in-right"></i>
            Login
          </NavLink>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
