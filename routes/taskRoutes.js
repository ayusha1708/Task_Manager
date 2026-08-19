const express= require("express");
const asyncHandler = require("../middleware/asyncHandler.js");
const errorHandler = require("../middleware/errorHandler.js");
const router = express.Router();
const con =  require("../controllers/taskController.js");

const validateTask = require("../middleware/validateTask.js");

router.get("/", asyncHandler(con.getAllTasks));
router.get("/completed", asyncHandler(con.getAllCompletedTasks));
router.get("/uncompleted",asyncHandler(con.getAllUncompletedTasks));
router.get("/:id",asyncHandler(con.getTaskById));


router.put("/:id",validateTask,asyncHandler(con.update));


router.post("/",  validateTask,asyncHandler(con.addNewTask));

router.delete("/:id",asyncHandler(con.deleteTaskById));


module.exports=router;