import express from "express"
import { CreateOrder, DeleteOrder, GetOrder, UpdateOrder } from "../OrderController.js"

const router = express.Router()


//create operation (took data from client/frontend and created a new table in the database).
router.post("/create",CreateOrder)

//get operation (fetching all the data from the database and sending it to the client/frontend).
 router.get("/find", GetOrder)




//delete operation (deleting a product from the database and sending a confirmation to the client/frontend).
router.delete("/delete/:id", DeleteOrder)


//status update
router.put("/update/:id", UpdateOrder)


export default router