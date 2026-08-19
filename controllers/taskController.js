const express= require("express");
const taskStorage=require("../storage/taskStorage");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");
// const getAllTasks =async(req,res)=>{
//     const tasks = await Task.find();
//     res.send(tasks);
// };
const getAllTasks = async (req, res) => {
    throw new Error("Testing error handling");
};

// const getTaskById =async(req,res)=>{
//      const id = req.params.id;
//      const task = await Task.findById(req.params.id);
//      res.json(task);
// };
const getTaskById = async (req, res) => {

    const task = await Task.findById(req.params.id);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    res.json(task);
};

const addNewTask = async(req,res)=>{
   
   
    
    const task = await Task.create({
    title: req.body.title
});
    return res.status(201).json(task);

};

const deleteTaskById=async(req,res)=>{
    const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    return res.json({
    message: "Task deleted"
});
};

const update = async(req,res)=>{

   
        const task = await
            Task.findByIdAndUpdate(
                req.params.id,
                
                { $set: req.body },
                {
                    new: true,
                    runValidators:true
                }
            );
            if(!task){
                return res.status(404).json({
                    message:"Task not found"
                });
            }
            return res.json(task);
        };


const getAllCompletedTasks=async(req,res)=>{
    const tasks =await Task.find({
        completed: true
    });
    return res.json(tasks);
};
const getAllUncompletedTasks=async(req,res)=>{
    const tasks = await Task.find({
        completed: false
    });
    return res.json(tasks);
};

module.exports={update,getAllTasks,getTaskById,deleteTaskById,addNewTask,getAllCompletedTasks,getAllUncompletedTasks};
