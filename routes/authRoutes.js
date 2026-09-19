const express = require("express");
const router = express.Router();



const { register,login } = require("../controllers/authController");
const asyncHandler = require("../middleware/asyncHandler");
const validateAuth = require("../middleware/validateAuth");

router.post("/register",validateAuth("register"), asyncHandler(register));
router.post("/login", validateAuth("login"),asyncHandler(login));

module.exports = router;

        //          CLIENT
        //             │
        //             ▼
        //   Middleware Validation
        //   "Is input well-formed?"
        //             │
        //             ▼
        //       CONTROLLER
        //   "Is operation allowed?"
        //             │
        //             ▼
        //   Mongoose Schema
        //   "Is data structurally
        //      valid for DB?"
        //             │
        //             ▼
        //          MongoDB