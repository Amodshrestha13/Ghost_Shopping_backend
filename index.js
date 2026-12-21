// accessing mongo db using mongoose.
import mongoose from "mongoose"
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
///
import dns from "node:dns"
import categoryRoutes from "./controllers/routes/categoryRoutes.js"
import productRoutes from"./controllers/routes/ProductsRoutes.js"
import userRoutes from"./controllers/routes/userRoutes.js"
import orderRoutes from "./controllers/routes/orderRoutes.js"



///
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config()

const app = express()
app.get("/", (req, res) => {
  res.send("Ghost Shopping Backend is running!");
});
app.use(express.json())
app.use(cors())
// app.use("/expenses", expenseRoutes)
// app.use("/users",userRoutes)
app.use("/category", categoryRoutes)
app.use("/product", productRoutes)
app.use("/user", userRoutes)
app.use("/order", orderRoutes)


///
 





const connectDB = async()=> {
 try {
   console.log("connecting to database ......");

   const res = await mongoose.connect(
     process.env.MONGO_URI
   );

   console.log('database connected successfully');
 }
 catch(err) {
   console.log("Database connection failed",err);
 }
}



connectDB()









app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`)
})