
import { Link, NavLink } from 'react-router-dom'
import { BsBoxSeamFill,BsPersonPlus,BsBoxArrowInRight } from "react-icons/bs";
const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="container-fluid">

        <Link className="navbar-brand-custom" to="/">
          <span className="brand-icon">
           <BsBoxSeamFill />
          </span>
          <span>PRODUCT<span className="brand-highlight">HUB</span></span>
        </Link>

        <div className="navbar-links">

          <NavLink to="/" className="custom-nav-link">
            <BsPersonPlus />
            Register
          </NavLink>

          <NavLink to="/login" className="custom-nav-link">
            <BsBoxArrowInRight />
            Login
          </NavLink>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
