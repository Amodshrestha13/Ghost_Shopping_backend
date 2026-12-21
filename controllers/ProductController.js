import Product from "../model/Product.js"

export const CreateProduct =  async(req,res)=>{
    console.log(req.body)
    const abc =await Product.create(req.body)
    console.log(abc)
    res.json({
        message:"Product created successfully",
        data:abc
    })

}

export const GetProduct = async(req,res)=>{
    const abc = await Product.find().populate('category')
    res.json({  
      message:"all Products fetched successfully",
      data:abc
    })
 } 

 export const UpdateProduct = async(req,res)=>{
  const updatedProduct = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Product updated successfully",
      data : updatedProduct
  })
}

export const DeleteProduct = async(req,res)=>{
    const deletedProduct = await Product.findByIdAndDelete(req.params.id)
    res.json({
        message : "Product deleted successfully",
        
    })
}
