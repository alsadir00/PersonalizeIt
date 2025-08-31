import express from "express"
import { createNote, deleteNote, getNotes } from "../controllers/notesController";


const notesRouter = express.Router();


notesRouter.get("/all-notes", getNotes )
notesRouter.post("/add-note", createNote )
notesRouter.delete("/delete-note/:id", deleteNote )



export default notesRouter;