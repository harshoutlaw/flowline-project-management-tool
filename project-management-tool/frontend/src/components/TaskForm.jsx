import React, { useState } from "react";

const TaskForm = ({ onSubmit, onCancel, members }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title,
      description,
      assignedTo: assignedTo || null,
      deadline: deadline || null,
      priority,
    });
    setTitle("");
    setDescription("");
    setAssignedTo("");
    setDeadline("");
    setPriority("Medium");
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <form className="modal-card" onSubmit={handleSubmit}>
        <h2>New task</h2>

        <label className="field-label" htmlFor="task-title">Title</label>
        <input
          id="task-title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Design the login screen"
          autoFocus
        />

        <label className="field-label" htmlFor="task-desc">Description</label>
        <textarea
          id="task-desc"
          className="input textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add any useful detail"
        />

        <div className="field-row">
          <div className="field-col">
            <label className="field-label" htmlFor="task-assignee">Assign to</label>
            <select
              id="task-assignee"
              className="input"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field-col">
            <label className="field-label" htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              className="input"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <label className="field-label" htmlFor="task-deadline">Deadline</label>
        <input
          id="task-deadline"
          type="date"
          className="input"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Add task
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
