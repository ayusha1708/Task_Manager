const express= require("express");
const taskStorage=require("../storage/taskStorage");
const Task = require("../models/Task");
const validateTaskQuery = require("../middleware/validateTaskQuery");
const ApiError = require("../utils/ApiError");


const getAllTasks = async (req, res) => {

    const { completed,search } = req.query;

    const filter = {
        user: req.user.userId
    };
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (completed !== undefined) {
        filter.completed = completed === "true";
    }
    if (search !== undefined) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    filter.title = {
        $regex: escapedSearch,
        $options: "i"
    };
}
    const skip = (page - 1) * limit;

    const tasks = await Task.find(filter)
     .select("title completed createdAt")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit).lean();
    //.select() = choose fields
//     const explanation = await Task.find(filter)
//     .sort({ createdAt: -1 })
//     .skip(skip)
//     .limit(limit)
//     .explain("executionStats");

// console.log(JSON.stringify(explanation, null, 2));

    const total = await Task.countDocuments(filter);

    const totalPages = Math.ceil(total / limit);

    return res.json({
        data: tasks,
        pagination: {
            page,
            limit,
            total,
            totalPages
        }
    });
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
     const allowedFields =["title", "completed"];
    const fields = Object.keys(req.body);
    if (fields.length === 0) {
    throw new ApiError(400, "No fields to update");
}

    const areValid=fields.every(field=>allowedFields.includes(field));
    if(areValid){

   
        const task = await
            Task.findOneAndUpdate({
               _id: req.params.id,
               user:req.user.userId
            },
                { $set: req.body},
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
            return res.json(task);}
      if (!areValid) {
    throw new ApiError(400, "Bad Request");
}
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
