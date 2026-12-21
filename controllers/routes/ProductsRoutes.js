import express from "express"
import { CreateProduct, DeleteProduct, GetProduct, UpdateProduct  } from "../ProductController.js"
import { verifyToken } from "../middlewares/authenticationMiddleware.js"

const router = express.Router()


//create operation (took data from client/frontend and created a new table in the database).
router.post("/create",verifyToken, CreateProduct)

//get operation (fetching all the data from the database and sending it to the client/frontend).
 router.get("/find", GetProduct)


 //put operation (updating the data in the database and sending it to the client/frontend).
 router.put("/update/:id",verifyToken, UpdateProduct)

//delete operation (deleting a product from the database and sending a confirmation to the client/frontend).
router.delete("/delete/:id",verifyToken, DeleteProduct)

export default router