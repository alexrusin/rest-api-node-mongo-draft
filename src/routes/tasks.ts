import express from "express";
import Task from "../models/Task";

export const taskRouter = express.Router();

taskRouter.get("/", async (req, res, next) => {
  try {
    const { name, dueDateFrom, dueDateTo } = req.query;
    const filter: any = {};

    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    if (dueDateFrom || dueDateTo) {
      filter.dueDate = {};
      if (dueDateFrom) {
        filter.dueDate.$gte = new Date(dueDateFrom as string);
      }
      if (dueDateTo) {
        filter.dueDate.$lte = new Date(dueDateTo as string);
      }
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
});

taskRouter.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ task });
  } catch (error) {
    next(error);
  }
});

taskRouter.post("/", async (req, res, next) => {
  try {
    const { name, description, dueDate, completed } = req.body;
    const task = new Task({
      name,
      description,
      dueDate,
      completed,
    });
    await task.save();
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
});

taskRouter.put("/:id", async (req, res, next) => {
  try {
    const { name, description, dueDate, completed } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { name, description, dueDate, completed },
      { new: true, runValidators: true },
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ task });
  } catch (error) {
    next(error);
  }
});

taskRouter.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
});
