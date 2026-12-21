import category from "../model/Category.js"

//create operation (took data from client/frontend and created a new table in the database).(category)

export const CreateCategory = async(req,res)=>{
    try{
        console.log(req.body)
    const abc =await category.create(req.body)
    console.log(abc)
    res.json({
        message:"category created successfully",
        data:abc
    })
    }catch(err){
        console.log("unable to create", err)
    }

}

//get operation (fetching all the data from the database and sending it to the client/frontend).(category)

 export const GetCategory = async(req,res)=>{
    const abc = await category.find()
    res.json({  
      message:"all categories fetched successfully",
      data:abc
    })
 } 

 
//put operation (updating the data in the database and sending it to the client/frontend).(category)

export const UpdateCategory = async(req,res)=>{
  const updatedCategory = await category.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Category updated successfully",
      data : updatedCategory
  })
}

//delete operation (deleting a category from the database and sending a confirmation to the client/frontend).(category)

export const DeleteCategory =  async(req,res)=>{
    const deletedCategory = await category.findByIdAndDelete(req.params.id)
    res.json({
        message : "Category deleted successfully",
        data : deletedCategory
    })
}
