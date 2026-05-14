import {body , validationResult} from "express-validator"

async function validate(req , res , next){
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({Message : errors.array()})
    }

    next()
}

export const registerValidator = [
    body("fullname")
    .notEmpty().withMessage("fullname can't be empty"),

    body("email")
    .notEmpty().withMessage("email can't be empty")
    .isEmail().withMessage("email must be a valid email"),

    body("password")
    .notEmpty().withMessage("password can't be empty")
    .isLength({min : 6}).withMessage("password must be 6 characters long"),

    body("isSeller")
    .isBoolean().withMessage("isSeller must be a boolean value"),

    body("contact")
    .notEmpty().withMessage("contact can't be empty")
    .matches(/^\d{10}$/).withMessage("contact must be a 10 digit number"),

    validate
]

export const loginValidator = [
    body("email")
    .notEmpty().withMessage("email can't be empty")
    .isEmail().withMessage("email must be a valid email"),

    body("password")
    .notEmpty().withMessage("password can't be empty")
    .isLength({min : 6}).withMessage("password must be 6 characters long"),

    validate
]