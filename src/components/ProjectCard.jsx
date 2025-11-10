import React from 'react'
import { Link } from 'react-router-dom'


export default function ProjectCard({ project }) {
return (
<div className="col">
<div className="card h-100 shadow-sm">
{project.images?.[0] && (
<img src={project.images[0]} className="card-img-top" alt={project.title} />
)}
<div className="card-body d-flex flex-column">
<h5 className="card-title">{project.title}</h5>
<p className="card-text flex-grow-1">{project.description}</p>
<Link to={`/project/${project.id}`} className="btn btn-sm btn-primary mt-auto">Voir le détail</Link>
</div>
</div>
</div>
)
}