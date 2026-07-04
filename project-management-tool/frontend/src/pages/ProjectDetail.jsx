import React, { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api.js";
import TaskItem from "../components/TaskItem.jsx";
import TaskForm from "../components/TaskForm.jsx";

const formatDate = (date) => {
  if (!date) return "No deadline set";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  const loadData = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`),
      ]);
      setProject(projectRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load project");
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0;
    const done = tasks.filter((t) => t.status === "Done").length;
    return Math.round((done / tasks.length) * 100);
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "All") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  const handleAddTask = async (payload) => {
    try {
      await api.post("/tasks", { ...payload, project: id });
      setShowForm(false);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create task");
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await api.put(`/tasks/${taskId}`, { status });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete task");
    }
  };

  if (!project) {
    return (
      <div className="page">
        {error ? <div className="alert-error">{error}</div> : <p className="empty-state">Loading…</p>}
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/" className="back-link">← All projects</Link>

      <div className="page-header">
        <div>
          <h1>{project.title}</h1>
          <p className="page-subtitle">{project.description || "No description provided."}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + New task
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="project-summary">
        <div className="summary-stat">
          <span className="summary-label">Deadline</span>
          <span className="summary-value">{formatDate(project.deadline)}</span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Owner</span>
          <span className="summary-value">{project.owner?.name}</span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Team</span>
          <span className="summary-value">
            {project.members?.length ? project.members.map((m) => m.name).join(", ") : "Just you"}
          </span>
        </div>
        <div className="summary-stat">
          <span className="summary-label">Progress</span>
          <span className="summary-value">{progress}% complete</span>
        </div>
      </div>

      <div className="progress-track progress-track-lg">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="task-filter-bar">
        {["All", "To Do", "In Progress", "Done"].map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? "filter-chip-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks here</h3>
          <p>Add a task to start tracking work for this project.</p>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm
          members={project.members?.length ? [project.owner, ...project.members] : [project.owner]}
          onSubmit={handleAddTask}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ProjectDetail;
