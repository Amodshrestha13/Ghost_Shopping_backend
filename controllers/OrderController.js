import Orders  from "../model/Orders.js"
import Products from "../model/Product.js"

export const CreateOrder =  async(req,res)=>{
    console.log(req.body)

    const quantity = Number(req.body.stock)

    if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Quantity must be at least 1." })
    }

    // lower the product's stock, only if enough is left
    const updated = await Products.findOneAndUpdate(
        { _id: req.body.product, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
    )

    if (!updated) {
        return res.status(400).json({ message: "Not enough stock for this order." })
    }

    const abc =await Orders.create(req.body)
    console.log(abc)
    res.json({
        message:"Orders created successfully",
        data:abc
    })

}

export const GetOrder = async(req,res)=>{
    const abc = await Orders.find().populate('user').populate('product')
    res.json({  
      message:"all orderrs fetched successfully",
      data:abc
    })
 } 

 export const DeleteOrder = async(req,res)=>{
     const deletedProduct = await Orders.findByIdAndDelete(req.params.id)
     res.json({
         message : "Product deleted successfully",
         
     })
 }


export const UpdateOrder = async (req, res) => {
  try {
    const { status } = req.body

    if (!["Pending", "Delivered","Cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" })
    }

    const order = await Orders.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: "Order not found" })
    }

    res.status(200).json({ message: "Order updated", data: order })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


