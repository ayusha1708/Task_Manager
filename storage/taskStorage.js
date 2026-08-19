const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "tasks.json");

const loadTasks=()=>{
    const text = fs.readFileSync(filePath,"utf-8");
    const tasks = JSON.parse(text);
    return tasks;

};

const getAllTasks =loadTasks;

const saveTasks=(tasks)=>{
    const text = JSON.stringify(tasks);
    fs.writeFileSync(filePath, text);

}


const getTaskById=(id)=>{

    const tasks = loadTasks();

    return tasks.find(
        task => task.id === id
    );
};


const addTask=(t)=>{
    const tasks= loadTasks();
    if(!t){
        return null;
    }
    else{
    const task ={
        id:tasks.length+1,
        title:t,
        completed:false
    }
    tasks.push(task);
    saveTasks(tasks);
    return tasks;
}

};

const updateTaskTitle=(id,newTitle)=>{
    const tasks= loadTasks();
    const ind = tasks.findIndex(task=> task.id===id);
    if(ind !=-1){
    if(!newTitle){
        return null;
    }
    else{
        tasks[ind].title=newTitle;
        saveTasks(tasks);
        return tasks[ind];
    }
        
    }
    else{
        return null;
    }
};

const updateTaskStatus=(id,completed)=>{
    const tasks= loadTasks();
  const ind = tasks.findIndex(task=> task.id===id);
    if(ind !=-1){
        tasks[ind].completed = completed;
        saveTasks(tasks); 
        return true;

    }
    else{
        return false;
    }
    
};

const deleteTask=(id)=>{
    const tasks= loadTasks();
     const ind = tasks.findIndex(task=> task.id===id);
    if(ind !=-1){
        tasks.splice(ind,1);
        saveTasks(tasks);
        return true;
    }
    else{
        return false;
    }
};

const getAllCompletedTasks = () => {
    const tasks= loadTasks();
  return tasks.filter(task => task.completed);
};

const getAllUncompletedTasks = () => {
     const tasks= loadTasks();
  return tasks.filter(task => !task.completed);
};

module.exports ={loadTasks,getAllTasks,getTaskById,saveTasks,updateTaskTitle,updateTaskStatus,deleteTask,addTask,getAllCompletedTasks,getAllUncompletedTasks};