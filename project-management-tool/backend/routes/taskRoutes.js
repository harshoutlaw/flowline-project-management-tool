const express = require("express");
const Task = require("../models/Task");
const Project = require("../models/Project");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// @route   POST /api/tasks
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, project, assignedTo, deadline, priority } = req.body;

    if (!title || !project) {
      return res.status(400).json({ message: "Task title and project are required" });
    }

    const projectExists = await Project.findById(project);
    if (!projectExists) return res.status(404).json({ message: "Project not found" });

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo: assignedTo || null,
      deadline,
      priority,
    });

    const populatedTask = await task.populate("assignedTo", "name email");
    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tasks/project/:projectId  (all tasks for a project)
router.get("/project/:projectId", protect, async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tasks/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { title, description, assignedTo, deadline, priority, status } = req.body;
    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.assignedTo = assignedTo ?? task.assignedTo;
    task.deadline = deadline ?? task.deadline;
    task.priority = priority ?? task.priority;
    task.status = status ?? task.status;

    const updated = await task.save();
    const populatedTask = await updated.populate("assignedTo", "name email");
    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tasks/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
