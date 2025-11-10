import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import yassine from '../assets/yassine.jpg'

export default function Home() {
const { darkMode } = useAuth()
return (
<div className="container py-5">
<div className="row align-items-center g-4">
<div className="col-md-5">
<img className="img-fluid rounded shadow" alt="Portrait" src={yassine} />
</div>
<div className="col-md-7">
<h1 className="display-6 fw-bold">Bienvenue sur mon portfolio</h1>
<p className="lead"> Étudiant en dernière année de Business Intelligence à l’Institut Supérieur de Gestion de Bizerte, je suis passionné 
  par le développement web, l’analyse de données et la création de solutions numériques modernes. <br />
  Mon objectif est de combiner mes compétences techniques et analytiques pour concevoir des projets utiles et bien pensés.</p>
<div className="mb-3">
<span className="badge bg-primary me-2">React</span>
<span className="badge bg-success me-2">JavaScript</span>
<span className="badge bg-dark">Bootstrap</span>
</div>
<Link to="/projects" className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'}`}>Voir mes projets</Link>
</div>
</div>
</div>
)
}