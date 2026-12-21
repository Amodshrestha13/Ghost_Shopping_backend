import mongoose from 'mongoose';
const { Schema } = mongoose;


const productsSchema = new Schema({
  name: String, 
  description: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  amount: Number,
  stock : Number,
  colour : String,
  url: String,
  size: String

},{timestamps:true});

const Products = mongoose.model('Products', productsSchema);

export default Products