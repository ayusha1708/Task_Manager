const express= require("express");
const taskStorage=require("../storage/taskStorage");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");


const getAllTasks =async(req,res)=>{
    const tasks = await Task.find({
        user:req.user.userId
    });
    res.send(tasks);
};
// const getAllTasks = async (req, res) => {
//     throw new Error("Testing error handling");
// };

// const getTaskById =async(req,res)=>{
//      const id = req.params.id;
//      const task = await Task.findById(req.params.id);
//      res.json(task);
// };
const getTaskById = async (req, res) => {

    const task = await Task.findOne({
        _id:req.params.id,
        user :req.user.userId
    });

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    res.json(task);
};

const addNewTask = async(req,res)=>{
   
   
    
    const task = await Task.create({
    title: req.body.title,
     user:req.user.userId
});
    return res.status(201).json(task);

};

const deleteTaskById=async(req,res)=>{
    const task = await Task.findOneAndDelete({
        _id:req.params.id,
    user:req.user.userId});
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
            Task.findOneAndUpdate({
               _id: req.params.id,
               user:req.user.userId
            },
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
        completed: true,
        user: req.user.userId
    });
    return res.json(tasks);
};
const getAllUncompletedTasks=async(req,res)=>{
    const tasks = await Task.find({
        completed: false,
        user:req.user.userId
    });
    return res.json(tasks);
};

module.exports={update,getAllTasks,getTaskById,deleteTaskById,addNewTask,getAllCompletedTasks,getAllUncompletedTasks};
