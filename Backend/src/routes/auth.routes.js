const {Router} =require('express')
const authController = require("../controllers/auth.controller")
const authMIddleware = require("../middlewares/auth.middleware")
const authRouter = Router()

authRouter.post("/register",authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */
authRouter.post("/login",authController.loginUserController)

/**
 @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */

 authRouter.get("/logout",authController.logoutUserController)

 /**
 @route GET /api/auth/get-me
 * @description get the current loggedin user details
 * @access Private
 */

 authRouter.get("/get-me",authMIddleware.authUser,authController.getMeController)

 


module.exports=authRouter