import React, { useState } from "react";

const ProjectForm = ({ onSubmit, onCancel, users }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [members, setMembers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description, deadline: deadline || null, members });
    setTitle("");
    setDescription("");
    setDeadline("");
    setMembers([]);
  };

  const toggleMember = (id) => {
    setMembers((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <form className="modal-card" onSubmit={handleSubmit}>
        <h2>New project</h2>

        <label className="field-label" htmlFor="proj-title">Title</label>
        <input
          id="proj-title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Website Redesign"
          autoFocus
        />

        <label className="field-label" htmlFor="proj-desc">Description</label>
        <textarea
          id="proj-desc"
          className="input textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this project about?"
        />

        <label className="field-label" htmlFor="proj-deadline">Deadline</label>
        <input
          id="proj-deadline"
          type="date"
          className="input"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        {users && users.length > 0 && (
          <>
            <label className="field-label">Team members</label>
            <div className="member-checklist">
              {users.map((u) => (
                <label key={u._id} className="member-checkbox">
                  <input
                    type="checkbox"
                    checked={members.includes(u._id)}
                    onChange={() => toggleMember(u._id)}
                  />
                  {u.name}
                </label>
              ))}
            </div>
          </>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create project
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
