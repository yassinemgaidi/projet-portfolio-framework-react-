import React from 'react'
import { useAuth } from '../context/AuthContext'


export default function Footer() {
const { darkMode } = useAuth()
return (
<footer className={`py-4 mt-auto ${darkMode ? 'bg-dark text-white-50' : 'bg-light text-muted'}`}>
<div className="container d-flex flex-wrap justify-content-between align-items-center">
<span>© {new Date().getFullYear()} Mon Portfolio</span>
<div className="d-flex gap-3">
<a href="#" className={darkMode ? 'link-light' : 'link-dark'}>LinkedIn</a>
<a href="#" className={darkMode ? 'link-light' : 'link-dark'}>GitHub</a>
<a href="#" className={darkMode ? 'link-light' : 'link-dark'}>Twitter</a>
</div>
</div>
</footer>
)
}