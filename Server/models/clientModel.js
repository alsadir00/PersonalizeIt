import mongoose, { mongo } from "mongoose";


const transactionSchema = new mongoose.Schema({
    reason: String,
    remark: String,
    type: { type: String, enum: ["credit", "debit"], required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});


const clientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true },
    type: { type: String, enum: ["energy", "smarket", "personall","personalh"], required: true },
    balance: { type: Number, default: 0 },
    isOpen: { type: Boolean, default: true },
    transactions: { type: [transactionSchema], default: [] }
}, { minimize: false })


const clientModel = mongoose.models.client || mongoose.model('client', clientSchema)

export default clientModel