import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import ProtectedRoute from './routes/ProtectedRoute'


function Layout({ children }) {
return (
<div className="d-flex flex-column min-vh-100">
<Navbar />
<main className="flex-grow-1">{children}</main>
<Footer />
</div>
)
}


export default function App() {
return (
<Layout>
<Routes>
<Route path="/login" element={<Login />} />
<Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
<Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
<Route path="/project/:id" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
<Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
<Route path="*" element={<Navigate to="/login" replace />} />
</Routes>
</Layout>
)
}