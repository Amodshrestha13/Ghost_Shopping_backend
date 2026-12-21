import User from "../model/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


export const CreateUser= async(req,res)=>{


    const {password} = req.body


    const existingEmail = await User.findOne({email:req.body.email})


    if(existingEmail) {
        return res.status(500).json({
            message : "Email already exists"
        })
    }


    const hashedPassword = await bcrypt.hash(password,10)


    const abc = await User.create({
        ...req.body,
        password :hashedPassword
    })
  
    res.json({
      message : "User created successfully",
      data : abc
    })
}


export const login = async(req,res)=> {


    const {email,password} = req.body
     const existingUser = await User.findOne({email:req.body.email})


    if(!existingUser) {
        return res.status(404).json({
            message : "User doesn't exist"
        })
    }

    const isMatch = await bcrypt.compare(password,existingUser.password)

    if(!isMatch) {
          return res.status(500).json({
            message : "Email or password doesn't match"
        })
    }

    const token = jwt.sign(
        {id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role},
        "mern",
        {expiresIn: "1h"}
    )

    return res.json({
        message : "Logged in successfully",
        user : existingUser,
        token : token   
    })


}

export const GetUser=  async(req,res)=>{
    const abc = await User.find()
    res.json({  
      message:"all Users fetched successfully",
      data:abc
    })
 } 

 
export const UpdateUser = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Hash password only if a new password is provided
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User data updated successfully",
      data: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message
    });
  }
};



 export const DeleteUser = async(req,res)=>{
     const deletedUser = await User.findByIdAndDelete(req.params.id)
     res.json({
         message : "Product deleted successfully",
         
     })
 }