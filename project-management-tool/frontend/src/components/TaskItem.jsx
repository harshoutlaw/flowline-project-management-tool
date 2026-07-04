import React from "react";

const priorityClass = {
  Low: "chip-low",
  Medium: "chip-medium",
  High: "chip-high",
};

const formatDate = (date) => {
  if (!date) return "No deadline";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const isOverdue = (date, status) => {
  if (!date || status === "Done") return false;
  return new Date(date) < new Date(new Date().toDateString());
};

const TaskItem = ({ task, onStatusChange, onDelete }) => {
  return (
    <div className={`task-row ${task.status === "Done" ? "task-row-done" : ""}`}>
      <div className="task-main">
        <div className="task-title-line">
          <span className="task-title">{task.title}</span>
          <span className={`chip ${priorityClass[task.priority] || "chip-medium"}`}>
            {task.priority}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span>{task.assignedTo ? `Assigned to ${task.assignedTo.name}` : "Unassigned"}</span>
          <span className={isOverdue(task.deadline, task.status) ? "task-overdue" : ""}>
            {formatDate(task.deadline)}
            {isOverdue(task.deadline, task.status) ? " · Overdue" : ""}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <select
          className="input status-select"
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
        <button className="btn btn-danger-ghost" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
