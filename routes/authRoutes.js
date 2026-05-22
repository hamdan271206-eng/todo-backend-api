const { body } = require("express-validator")

const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate")

const { register, login } = require("../controllers/authController");

router.post("/register",  
    [
        body("email")
            .isEmail()
            .withMessage("valid email required"),

            body("password")
            .isLength({min: 6})
            .withMessage("password must atleast of 6 letter ")
        
        
        ],

        validate,
        
        
        register);
router.post("/login", login);

module.exports = router;