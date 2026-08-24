const express= require("express");
const asyncHandler = require("../middleware/asyncHandler.js");
const authMiddleware= require("../middleware/authMiddleware.js");
const errorHandler = require("../middleware/errorHandler.js");
const router = express.Router();
const con =  require("../controllers/taskController.js");

const validateTask = require("../middleware/validateTask.js");

router.get("/", authMiddleware,asyncHandler(con.getAllTasks));
router.get("/completed", authMiddleware,asyncHandler(con.getAllCompletedTasks));
router.get("/uncompleted",authMiddleware,asyncHandler(con.getAllUncompletedTasks));
router.get("/:id",authMiddleware,asyncHandler(con.getTaskById));


router.put("/:id",authMiddleware,validateTask,asyncHandler(con.update));


router.post("/", authMiddleware, validateTask,asyncHandler(con.addNewTask));

router.delete("/:id",authMiddleware,asyncHandler(con.deleteTaskById));


module.exports=router;