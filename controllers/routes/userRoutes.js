import express from "express"

import { CreateUser, GetUser, login, DeleteUser, UpdateUser } from "../userController.js"


const router = express.Router()


//create operation (took data from client/frontend and created a new table in the database).
router.post("/create",CreateUser)

//login operation (verifying user credentials and sending a response to the client/frontend).
router.post("/login",login)

//get operation (fetching all the data from the database and sending it to the client/frontend).
 router.get("/find",  GetUser  )

 router.delete("/delete/:id", DeleteUser)

  router.put("/update/:id", UpdateUser)

 


 

export default router