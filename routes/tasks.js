const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


router.post("/tasks", async (req, res) => {
  try {
    const task = new Task(req.body); 
    const savedTask = await task.save();
    res.send(savedTask); 
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/tasks", async (req, res) => {
  try {
    let sortOrder = 1; 
    if (req.query.sort === "desc") sortOrder = -1;

    const tasks = await Task.find().sort({ createdAt: sortOrder });
    res.send(tasks);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/tasks/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const tasks = await Task.find({ title: { $regex: q, $options: "i" } });
    res.send(tasks);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).send({ error: "Task not found" });
    res.send(task);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


router.delete("/tasks/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: "Task deleted" });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/tasks/stats", async (req, res) => {
  try {
    const tasks = await Task.find();
    const stats = { todo: 0, inProgress: 0, done: 0 };

    tasks.forEach(task => {
      if (task.status === "todo") stats.todo++;
      else if (task.status === "in-progress") stats.inProgress++;
      else if (task.status === "done") stats.done++;
    });

    res.send(stats);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;