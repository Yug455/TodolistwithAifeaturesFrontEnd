const {body,param,validationResult}=require("express-validator")
const bodyvalidator = [
     body('name') // checks req.body.name                       //}
    .notEmpty() // should not be empty                          //}}treated as middleware1
    .withMessage("cant be an empty") ,// message given in error  //}
    // 2nd middleware
    body('emailID')
    .isEmail().withMessage("not a valid email")
    .notEmpty().withMessage("email should not be empty")
    
]
const listvalidator = [
    body("title")
    .notEmpty()
    .withMessage("title cannot be leaved empty"),
    body("body")
    .notEmpty()
    .withMessage("body cannot be empty"),
    param('id')
    .notEmpty()
]
const validator=(req,res,next)=>{
   
      const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({
            errors: result.array()
        });
    }
    next()
    
}
module.exports={bodyvalidator,listvalidator,
    validator};