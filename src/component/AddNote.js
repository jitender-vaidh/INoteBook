import React, { useContext, useState } from 'react'
import NoteContext from '../context/notes/NoteContext';

function AddNote(props) {
    const context = useContext(NoteContext);
    // eslint-disable-next-line
    const { addNote } = context;

    const [note, setNote] = useState({ title: "", description: "", tag: "" });
    // Handle Add A Note.
    const handleAddNote = (e) => {
        e.preventDefault();
        addNote(note.title, note.description, note.tag);
        setNote({ title: "", description: "", tag: "" });
        props.showAlert("Added note successfully", "success")
    }
    // On change function.
    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }
    return (
        <>
            <h2 className="mb-2">Add a note</h2>
            <div className="mb-3 row">
                <label htmlFor="title" className="col-sm-2 col-form-label">Title</label>
                <div className="col-sm-12">
                    <input type="text" className="form-control" id="title" name="title" value={ note.title } minLength={ 5 } required onChange={ onChange } />
                </div>
            </div>
            <div className="mb-3 row">
                <label htmlFor="description" className="col-sm-2 col-form-label">Description</label>
                <div className="col-sm-12">
                    <input type="text" className="form-control" minLength={ 5 } required id="description" value={ note.description } name="description" onChange={ onChange } />
                </div>
            </div>
            <div className="mb-3 row">
                <label htmlFor="tag" className="col-sm-2 col-form-label">Tag</label>
                <div className="col-sm-12">
                    <input type="text" className="form-control" value={ note.tag } id="tag" name="tag" onChange={ onChange } />
                </div>
            </div>
            <div className="mb-2 row">
                <div className="col-sm-12">
                    <button disabled={ note.title.length < 5 || note.description.length < 5 } type="submit" className="btn btn-primary mb-3" onClick={ handleAddNote }>Add Note</button>
                </div>
            </div>
        </>
    )
}

export default AddNote
