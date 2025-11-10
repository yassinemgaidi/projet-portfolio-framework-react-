
import React, { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects.js"; 

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = projects.filter((p) => {
    const byCat = category === "All" || p.category === category;
    const byQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    return byCat && byQuery;
  });

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap gap-2 align-items-center mb-4">
        <div className="btn-group" role="group" aria-label="Category filter">
          {categories.map((c) => (
            <button
              key={c}
              className={`btn btn-sm ${
                c === category ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ms-auto" style={{ minWidth: 260 }}>
          <input
            type="search"
            className="form-control form-control-sm"
            placeholder="Search project..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="alert alert-info">
          No projects match your search.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
