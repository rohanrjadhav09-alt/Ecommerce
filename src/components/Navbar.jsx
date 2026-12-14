
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import {
    FaShoppingCart,
    FaUserCircle,
    FaMoon,
    FaSun,
    FaSignOutAlt,
    FaStore
} from 'react-icons/fa'
// import { FaSun } from "react-icons/fa6";
import { ThemeContext } from '../themeContext/ThemeProvider'

const Navbar = ({loggedUser, setLoggedUser, cartLength}) => {
    const {theme, toggleTheme} = useContext(ThemeContext)
  function handleLogout(){
    setLoggedUser(null)
  }
    return (
        <nav className={`
            navbar navbar-expand-lg shadow-sm bg-body-tertiary sticky-top
            ${theme === 'light' ? 'bg-body-tertiary ' : 'bg-dark'}
         `}

        data-bs-theme={theme == 'dark' && "dark"}
        >
            <div className="container">

                {/* Logo */}
                <Link className="navbar-brand fw-bold fs-4" to="/">
                    <FaStore className="text-warning me-2" />
                    Shop<span className="text-warning">Zone</span>
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar Content */}
                <div className="collapse navbar-collapse" id="navbarContent">

                    <div className="ms-auto d-flex flex-column flex-lg-row align-items-lg-center gap-3 py-3 py-lg-0">

                        {/* User */}
                        <div className="d-flex align-items-center ">
                            <FaUserCircle size={22} className="me-2 text-warning" />
                            <span className="fw-semibold text-warning">{loggedUser?.name}</span>
                        </div>

                        {/* Cart */}
                        <Link
                            to="/cart"
                            className="btn btn-light position-relative"
                        >
                            <FaShoppingCart className="me-2" />
                            Cart
                            <span className="badge bg-warning text-dark ms-2">
                                {cartLength}
                            </span>
                        </Link>

                        {/* Theme */}
                        <button className="btn btn-outline-warning"
                        onClick={toggleTheme}
                        >
                            {
                              theme == 'light'  ? <FaSun   />
                              : <FaMoon /> 
                            
                            }
                           
                        </button>

                        {/* Logout */}
                        {
                          loggedUser ? ( <button className="btn btn-danger"
                        onClick={()=>handleLogout()}
                        >
                            <FaSignOutAlt className="me-2" />
                            Logout
                        </button>) : (
                          <Link to='/' className='btn btn-success'>LOGIN</Link>
                        )
                        }
                       

                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar