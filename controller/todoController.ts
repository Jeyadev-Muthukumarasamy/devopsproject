import type { Request, Response } from "express"
import { prisma } from "../lib/prisma.js"

export const createtodo = async (req:Request,res:Response)=>{
    try{
        const {todo,completed} = req.body;
        if(!todo){
            return res.status(400).json({
                message:"Enter Valid todo"
            })
        }
        const createtodo = await prisma.todo.create({
            data:{
                todo:todo,
                completed:false
            }
        })
        res.status(200).json({
            message:"sucess"
        })
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const getTodo = async(req:Request,res:Response) =>{
    try {
        const todo = await prisma.todo.findMany()
        res.status(200).json({
            message:"success",
            data:todo
        })
    } catch (error) {
        res.status(500).json({
            message:"error",
            error:error
        })
    }
}

export const getTodoById = async(req:Request,res:Response) =>{
    try {
        const {id} = req.params;
        if(typeof id !== "string"){
            return res.status(400).json({
                message:"Invalid id"
            })
        }
        const fetchTodo = await prisma.todo.findUnique({
            where:{
                id:id
            }
        })
        res.status(200).json({
            message:"suceess",
            data:fetchTodo
        })
    } catch (error) {
        res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const updateTodo = async(req:Request,res:Response) => {
    try{
        const {id} = req.params;
        const {todo,completed} = req.body;
        if(typeof id !== "string"){
            return res.status(400).json({
                message:"Invalid id"
            })
        }
        const updateTodo = await prisma.todo.update({
            where:{
                id:id
            },
            data:{
                todo:todo
            }
        })
        return res.status(200).json({
            message:"sucess",
            data:todo
        })
    }catch(error){
        res.status(500).json({
            message:"error",
            error:error
        })
    }
}

export const deleteTodo = async(req:Request,res:Response)=>{
    try{
        const {id} = req.params;
        if(typeof id !== "string"){
            return res.status(400).json({
                message:"Invalid id"
            })
        }
        const deleteTodo = await prisma.todo.delete({
            where:{
                id:id
            }
        })
    }catch(error){
        return res.status(500).json({
            message:"error",
            error:error
        })

    }
}
