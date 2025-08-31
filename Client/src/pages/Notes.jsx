import React, { useState } from "react";
import { notes } from "../assets/assets.js";

const Notes = () => {
  const [noteCollection, setNoteCollection] = useState([...notes]);

  const [showInput, setShowInput] = useState(false);
  const [note, setNote] = useState("");
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState(""); // single tag string
  const [showIndex, setShowIndex] = useState(null);

  const clearItem = () => {
    setTitle("");
    setNote("");
    setTag("");
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!title || !note) return;

    const data = {
      _id: `note${noteCollection.length + 1}`, 
      title,
      tag,
      date: new Date().toISOString(), // always ISO for consistency
      note,
    };

    setNoteCollection((prev) => [...prev, data]);
    setShowInput(false);
    clearItem();
  };

  const deleteNote = (id) => {
    setNoteCollection((prev) => prev.filter((n) => n._id !== id));
    if (showIndex === id) setShowIndex(null); 
  };

  const selectedNote = noteCollection.find((note) => note._id === showIndex);

  return (
    <div className="flex flex-col gap-3">
      {/* Top Bar */}
      <div className="border-2 -mt-5 mx-5 border-[#5b798bff] rounded-xl">
        <div className="flex justify-evenly px-5 py-5">
          <p className="font-bold text-2xl">Manage Notes</p>
          <button
            onClick={() => setShowInput(true)}
            className="border-2 border-[#5b798bff] cursor-pointer hover:bg-[#5b798bff] hover:text-white transition-all duration-300 px-2 py-2 rounded-xl flex gap-2 items-center"
          >
            Add Notes
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </span>
          </button>
        </div>

        {/* Input Form */}
        {showInput && (
          <div className="mt-5 mb-3">
            <div className="bg-white flex flex-col mx-4 p-5 rounded-lg">
              <div className="flex justify-between items-center">
                <h2 className="text-xl text-[#5b798bff] font-bold mb-4">
                  Take Note
                </h2>
                <button
                  onClick={() => {
                    setShowInput(false);
                    clearItem();
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-8 cursor-pointer hover:text-[#5b798bff]"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>

              <form className="flex flex-col gap-3">
                <input
                  required
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  type="text"
                  placeholder="Set Title"
                  className="w-full outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                />
                <input
                  onChange={(e) => setTag(e.target.value)}
                  value={tag}
                  type="text"
                  placeholder="Set Tag"
                  className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                />
                <textarea
                  required
                  onChange={(e) => setNote(e.target.value)}
                  value={note}
                  placeholder="Notes..."
                  className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg h-24"
                />
                <div className="flex gap-2">
                  <button
                    onClick={addItem}
                    className="rounded-lg cursor-pointer hover:bg-[#365d75ff] w-full px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={clearItem}
                    className="rounded-lg cursor-pointer hover:bg-red-700 w-full px-3 py-1.5 bg-red-600 text-white font-bold"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Notes List */}
      <div className="border border-gray-500 mt-10 mx-5 rounded-xl overflow-y-scroll h-160">
        <p className="font-bold text-2xl text-center">All Notes</p>
        {noteCollection.map((note) => (
          <div key={note._id} className="flex flex-col gap-3 px-5 py-3">
            <div className="border rounded-lg px-5 flex flex-col gap-2 py-3">
              <div className="flex justify-between px-2">
                <p className="font-bold text-lg">{note.title}</p>
                <p className="font-semibold">
                  {new Date(note.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-500">
                  {note.note.length > 21 ? note.note.slice(0, 21) + "..." : note.note}
                </p>
              </div>
              <div className="flex justify-between px-1 items-center">
                <button
                  onClick={() => setShowIndex(note._id)}
                  className="rounded-lg cursor-pointer hover:bg-[#365d75ff] px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                >
                  See Details
                </button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 cursor-pointer hover:text-red-600"
                  onClick={() => deleteNote(note._id)}
                >
                  <path
                    fillRule="evenodd"
                    d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}

        {/* Modal */}
        {showIndex && selectedNote && (
          <div className="absolute top-40 left-0 right-0 bg-white z-10 p-5 rounded-lg shadow-lg mx-10 h-100 overflow-y-scroll">
            <div className="w-full flex justify-end">
              <button onClick={() => setShowIndex(null)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-8 cursor-pointer hover:text-[#5b798bff]"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            <div className="px-5 flex flex-col gap-3 py-3">
              <p className="font-bold text-xl">{selectedNote.title}</p>
              <p className="text-gray-500">{selectedNote.note}</p>
              <p className="font-semibold">
                {new Date(selectedNote.date).toLocaleDateString()}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
