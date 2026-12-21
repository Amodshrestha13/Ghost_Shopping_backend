import mongoose  from 'mongoose'

const{Schema} = mongoose

const categorySchema = new Schema({
    title:{
        type: String,
         required: true,
        unique: true
    },
    description: String
})

const Category = mongoose.model('Category', categorySchema);

 export default  Category