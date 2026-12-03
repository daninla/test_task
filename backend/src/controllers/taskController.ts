import type { RequestHandler } from "express";
import type { TaskStatus } from "../constants/index.js";
import { Task } from "../db/models/index.js";
import type { TaskInput } from "../utils/schemas/index.js";

const notFound = () => Object.assign(new Error("Task not found"), { status: 404 });

type TaskParams = { id: string };
type TaskRequest = RequestHandler<TaskParams, unknown, TaskInput>;

export const getTasks: TaskRequest = async (req, res, next) => {
  try {
    const userId = req.userId!;
    const status = typeof req.query.status === "string" ? req.query.status as TaskStatus : undefined;
    const tasks = await Task.findAll({
      where: { userId, ...(status ? { status } : {}) },
      order: [["createdAt", "DESC"]],
    });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const getTaskById: TaskRequest = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: Number(req.params.id), userId: req.userId! } });
    if (!task) throw notFound();
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const createTask: TaskRequest = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.create({
      title,
      description,
      ...(status !== undefined ? { status } : {}),
      userId: req.userId!,
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask: TaskRequest = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: Number(req.params.id), userId: req.userId! } });
    if (!task) throw notFound();

    const { title, description, status } = req.body;
    await task.update({ title, description, status });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTask: TaskRequest = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: Number(req.params.id), userId: req.userId! } });
    if (!task) throw notFound();
    await task.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
