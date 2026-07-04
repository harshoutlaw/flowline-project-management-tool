import React from "react";
import { Link } from "react-router-dom";

const statusClass = {
  "Not Started": "badge-neutral",
  "In Progress": "badge-progress",
  Completed: "badge-done",
};

const formatDate = (date) => {
  if (!date) return "No deadline";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const ProjectCard = ({ project, onDelete }) => {
  return (
    <div className="project-card">
      <div
        className="progress-spine"
        style={{ "--progress": `${project.progress || 0}%` }}
        aria-hidden="true"
      />
      <div className="project-card-body">
        <div className="project-card-header">
          <h3>
            <Link to={`/projects/${project._id}`}>{project.title}</Link>
          </h3>
          <span className={`badge ${statusClass[project.status] || "badge-neutral"}`}>
            {project.status}
          </span>
        </div>
        <p className="project-desc">{project.description || "No description provided."}</p>
        <div className="project-meta">
          <span>Deadline: {formatDate(project.deadline)}</span>
          <span>{project.taskCount || 0} tasks</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${project.progress || 0}%` }} />
        </div>
        <div className="progress-label">{project.progress || 0}% complete</div>
        <div className="project-card-actions">
          <Link className="btn btn-secondary" to={`/projects/${project._id}`}>
            Open project
          </Link>
          <button className="btn btn-danger-ghost" onClick={() => onDelete(project._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
