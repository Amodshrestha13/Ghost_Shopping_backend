import mongoose from 'mongoose'

const { Schema } = mongoose;

const ordersSchema = new Schema({

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Products',
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    amount: Number,
    stock: Number,
    colour: String,
    size: String,
    contact: Number,
    status: {
        type: String,
        enum: ["Pending", "Delivered","Cancelled"],
        default: 'Pending'
    }

}, { timestamps: true })

const Orders = mongoose.model('Orders', ordersSchema)

export default Orders;