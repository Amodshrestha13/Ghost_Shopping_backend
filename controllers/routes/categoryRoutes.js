import express from "express"
import {CreateCategory, DeleteCategory, GetCategory, UpdateCategory} from "../CategoryController.js"


const router = express.Router()


//create operation (took data from client/frontend and created a new table in the database).
router.post("/create",CreateCategory)

//get operation (fetching all the data from the database and sending it to the client/frontend).
 router.get("/find", GetCategory )


 //put operation (updating the data in the database and sending it to the client/frontend).
 router.put("/update/:id", UpdateCategory)

//delete operation (deleting a Category from the database and sending a confirmation to the client/frontend).
router.delete("/delete/:id", DeleteCategory)

export default router