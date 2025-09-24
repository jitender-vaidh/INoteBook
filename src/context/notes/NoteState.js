import React, { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState = (props) => {
    const host = "http://localhost:5000";
    const NotesInitial = [];
    const [notes, setNotes] = useState(NotesInitial);

    // Get all the Notes
    const getAllNotes = async () => {
        // TODO: API call.
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem('Token')
            }
        });
        const json = await response.json()
        setNotes(json);
    }

    // Add a note
    const addNote = async (title, description, tag) => {
        const response = await fetch(`${host}/api/notes/addnote/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem('Token')
            },
            body: JSON.stringify({ title, description, tag })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to add note:", response.status, data);
            return;
        }
        // Update local state with actual data from server
        setNotes(notes.concat(data));
    };

    // Edit a note
    const editNote = async (id, title, description, tag) => {
        // TODO: API call. 
        const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem('Token')
            },
            body: JSON.stringify({ title, description, tag })
        });
        const data = await response.json();
        if (!response.ok) {
            console.log("Failed to update note:", data);
            return;
        }
        // Update the note in client-side state immutably.
        let newNotes = JSON.parse(JSON.stringify(notes))
        const updatedNotes = newNotes.map(note =>
            note._id === id ? { ...note, title, description, tag } : note
        );
        setNotes(updatedNotes);
        // for (let index = 0; index < notes.length; index++) {
        //     const element = notes[index];
        //     if (element._id === id) {
        //         element.title = title;
        //         element.description = description;
        //         element.tag = tag;
        //     }
        // }
    };
    // Delete a note
    const deleteNote = async (id) => {
        // TODO: API call.
        const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem('Token')
            }
        });
        const json = response.json();
        console.log(json);
        const newNote = notes.filter((note) => (note._id !== id));
        setNotes(newNote);
    };

    return (
        <NoteContext.Provider value={ { notes, addNote, editNote, deleteNote, getAllNotes } }>
            { props.children }
        </NoteContext.Provider>
    )
}

export default NoteState;