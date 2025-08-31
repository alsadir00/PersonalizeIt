import notesModel from '../models/notesModel.js'



export const getNotes = async (req, res) => {

    try {
        const notes = await notesModel.find({});
        res.json({ success: true, notes });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}

export const createNote = async (req, res) => {

     try {
        const { title, note, tags } = req.body;

        const data = {
            title,
            note,
            tags,
            date: new Date.now()
        }
        const newNote = new notesModel(data);
        await newNote.save();
        res.json({ success: true, message: "Note added successfully!", note: newNote });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}
export const deleteNote = async (req, res) => {
    try {

        const { id } = req.params;
        await notesModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Note is deleted successfully!" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}