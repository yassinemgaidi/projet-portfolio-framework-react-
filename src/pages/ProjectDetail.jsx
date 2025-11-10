
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import projects from "../data/projects.js"; 

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning d-flex justify-content-between align-items-center">
          <span>Project not found.</span>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-7">
          <h1 className="h3 mb-3">{project.title}</h1>
          <p className="lead">{project.long}</p>
          <div className="mb-3">
            {project.tech.map((t) => (
              <span key={t} className="badge text-bg-secondary me-2">
                {t}
              </span>
            ))}
          </div>
          <div className="d-flex gap-2">
            
            {project.links?.github && (
              <a
                className="btn btn-outline-dark"
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            )}
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </div>
        <div className="col-md-5">
          {project.images?.[0] && (
            <img
              className="img-fluid rounded shadow"
              src={project.images[0]}
              alt={project.title}
            />
          )}
        </div>
      </div>
    </div>
  );
}
