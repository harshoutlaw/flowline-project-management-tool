import React, { useEffect, useState } from "react";
import api from "../api/api.js";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = async () => {
    try {
      const { data } = await api.get("/projects");
      setProjects(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load projects");
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const { data } = await api.get("/auth/users");
      setUsers(data);
    } catch (err) {
      // non-fatal, member list is optional
    }
  };

  useEffect(() => {
    loadProjects();
    loadUsers();
  }, []);

  const handleCreateProject = async (payload) => {
    try {
      await api.post("/projects", payload);
      setShowForm(false);
      loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project");
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project and all its tasks?")) return;
    try {
      await api.delete(`/projects/${id}`);
      loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete project");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Your projects</h1>
          <p className="page-subtitle">Track progress across everything you're working on.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + New project
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <p className="empty-state">Loading projects…</p>
      ) : projects.length === 0 ? (
        <div className="empty-state">
          <h3>No projects yet</h3>
          <p>Create your first project to start assigning tasks and tracking deadlines.</p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} onDelete={handleDeleteProject} />
          ))}
        </div>
      )}

      {showForm && (
        <ProjectForm
          users={users}
          onSubmit={handleCreateProject}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
