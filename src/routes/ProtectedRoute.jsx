import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function ProtectedRoute({ children }) {
const { isLoggedIn } = useAuth()
return isLoggedIn ? children : <Navigate to="/login" replace />
}


// ---------------------------------------------
// src/data/projects.js (mock, prêt pour backend)
// ---------------------------------------------
export const projects = [
{
id: '1',
title: 'Portfolio React',
description: 'Site personnel présentant mes projets et compétences.',
long: 'Un portfolio moderne réalisé avec React, React Router et Bootstrap. Comprend une page d\'accueil, une liste de projets et un formulaire de contact.',
category: 'Web',
tech: ['React', 'React Router', 'Bootstrap'],
images: ['https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1200&auto=format&fit=crop'],
links: { demo: '#', github: '#' }
},
{
id: '2',
title: 'API Node.js',
description: 'API REST pour gérer des tâches.',
long: 'Une API simple construite avec Express et MongoDB, fournissant des endpoints CRUD.',
category: 'Backend',
tech: ['Node.js', 'Express', 'MongoDB'],
images: ['https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop'],
links: { demo: '#', github: '#' }
},
{
id: '3',
title: 'App Mobile Fitness',
description: 'Suivi d\'entraînement et conseils.',
long: 'Application mobile prototype avec suivi des séances, stats et recommandations.',
category: 'Mobile',
tech: ['React Native', 'Expo'],
images: ['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop'],
links: { demo: '#', github: '#' }
}
]