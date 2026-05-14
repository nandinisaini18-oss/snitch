// import {body , validationResult} from "express-validator"

// async function validate(req , res , next){
//     const errors = validationResult(req)

//     if(!errors.isEmpty()){
//         return res.status(400).json({message : errors.array()})
//     }

//     next()
// }

// const validateCreateProduct = [
//     body("title").notEmpty().withMessage("title can't be empty"),
//     body("description").notEmpty().withMessage("description can't be empty"),
//     body("priceAmount").notEmpty().withMessage("priceAmount can't be empty"),
//     body("priceCurrency").notEmpty().withMessage("priceCurrency can't be empty"),

//     validate
// ]

// export default validateCreateProduct