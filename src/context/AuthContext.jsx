import React, { createContext, useContext, useEffect, useState } from 'react'


const AuthContext = createContext()


export function AuthProvider({ children }) {
const [isLoggedIn, setIsLoggedIn] = useState(false)
const [user, setUser] = useState(null)
const [darkMode, setDarkMode] = useState(() => {
const saved = localStorage.getItem('portfolio-dark')
return saved ? JSON.parse(saved) : false
})


useEffect(() => {
localStorage.setItem('portfolio-dark', JSON.stringify(darkMode))
document.body.classList.toggle('bg-dark', darkMode)
document.body.classList.toggle('text-white', darkMode)
}, [darkMode])


const login = (data) => { setIsLoggedIn(true); setUser(data) }
const logout = () => { setIsLoggedIn(false); setUser(null) }
const toggleDarkMode = () => setDarkMode((v) => !v)


return (
<AuthContext.Provider value={{ isLoggedIn, user, login, logout, darkMode, toggleDarkMode }}>
{children}
</AuthContext.Provider>
)
}


export function useAuth() { return useContext(AuthContext) }