const userModel = require("../models/user.model")
const bycrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")





async function registerUserController(req,res){

  const{username,email,password}=req.body

  if(!username||!email||!password){
    return res.status(400).json({
      message:"Please provide username,email,password"
    })
  }
  const isUserAlreadyExists = await userModel.findOne({
    $or:[{username},{email}]
  })

  if(isUserAlreadyExists){
    return res.status(400).json({
      message:"Account already exists with this email address or username"
    })
  }

  const hash = await bycrypt.hash(password,10)

  const user = await userModel.create({
    username,
    email,
    password:hash
  })

  const token = jwt.sign({
    id:user._id,
    useranem:user.username
  },
process.env.JWT_SECRET,
{espiresIn:"Id"}
)
res.cookies("token",token)

res.status(201).json({
  message:"User registered successfully",
  user:{
    id:user._id,
    username:user.username,
    email:user.email
  }
})
}

module.exports={
  registerUserController
}