import mongoose from 'mongoose'


const ordersSchema = new mongoose.Schema({
    name: {type: String , required: true},
    tag: {type: String},
    orders: {type: Array , required: true},
    date: {type: Number},
},{minimize: false})


const ordersModel =mongoose.model.orders || mongoose.model("orders", ordersSchema)

export default ordersModel;