import createError from "http-errors";
import { Task } from "../db/models/index.js";

const pickFields = (source) => {
  const data = {};
  const allowedKeys = ["title", "description", "status"];

  for (const key of allowedKeys) {
    if (source[key] !== undefined) {
      data[key] = source[key];
    }
  }

  return data;
};

export const getTasks = async (req, res, next) => {
  try {
    const where = { userId: req.userId };

    if (req.query.status) {
      where.status = req.query.status;
    }

    const tasks = await Task.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!task) {
      throw createError(404, "Task not found");
    }

    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({
      title,
      description,
      ...(status !== undefined ? { status } : {}),
      userId: req.userId,
    });

    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!task) {
      throw createError(404, "Task not found");
    }

    const { title, description, status } = req.body;
    const updatedFields = pickFields({ title, description, status });

    await task.update(updatedFields);

    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!task) {
      throw createError(404, "Task not found");
    }

    await task.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
