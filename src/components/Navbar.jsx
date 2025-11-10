import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function Navbar() {
const { isLoggedIn, logout, darkMode, toggleDarkMode } = useAuth()
const navigate = useNavigate()
const handleLogout = () => { logout(); navigate('/login', { replace: true }) }


const base = darkMode ? 'navbar navbar-expand-lg navbar-dark bg-dark' : 'navbar navbar-expand-lg navbar-light bg-light'


return (
<nav className={base}>
<div className="container">
<Link className="navbar-brand fw-bold" to="/home">MyPortfolio</Link>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbars">
<span className="navbar-toggler-icon"></span>
</button>
<div className="collapse navbar-collapse" id="navbars">
<ul className="navbar-nav me-auto mb-2 mb-lg-0">
<li className="nav-item"><NavLink className="nav-link" to="/home">Accueil</NavLink></li>
<li className="nav-item"><NavLink className="nav-link" to="/projects">Projets</NavLink></li>
<li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
</ul>
<div className="d-flex gap-2">
<button className={`btn btn-sm ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'}`} onClick={toggleDarkMode}>
{darkMode ? 'Light' : 'Dark'} mode
</button>
{isLoggedIn ? (
<button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>Déconnexion</button>
) : (
<Link className="btn btn-sm btn-primary" to="/login">Login</Link>
)}
</div>
</div>
</div>
</nav>
)
}