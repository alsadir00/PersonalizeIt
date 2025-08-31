import mongoose from 'mongoose'


const notesSchema = new mongoose.Schema({
    title: {type: String , required: true},
    tag: {type: String},
    note: {type: String , required: true},
    date: {type: Number},
},{minimize: false})


const notesModel =mongoose.model.notes || mongoose.model("notes", notesSchema)

export default notesModel;