import type { Request,Response } from "express";
import { Router } from "express";
import { createtodo, deleteTodo, getTodo, getTodoById, updateTodo } from "../controller/todoController.js";
export const router = Router();
router.post("/",createtodo)
router.get("/",getTodo)
router.get("/:id",getTodoById)
router.put("/:id",updateTodo)
router.delete("/:id",deleteTodo)

export default router;
