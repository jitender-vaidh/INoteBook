import React, { useState, useContext, useEffect, useRef } from 'react'
import NoteContext from '../context/notes/NoteContext';
import NoteItem from './NoteItem';
import AddNote from './AddNote';
import { useNavigate } from 'react-router-dom';
function Notes(props) {
    const context = useContext(NoteContext);
    const navigate = useNavigate();
    // eslint-disable-next-line
    const { notes, editNote, addNote, getAllNotes } = context;
    useEffect(
        () => {
            if (localStorage.getItem('Token')) {
                getAllNotes();
            } else {
                navigate("/login")
            }
            // eslint-disable-next-line
        }, []);

    const [note, setNote] = useState({ id: "", EditTitle: "", EditDescription: "", EditTag: "" });

    const ref = useRef(null);
    const refClose = useRef(null);
    const updateNote = (currentNote) => {
        ref.current.click();
        setNote({ id: currentNote._id, EditTitle: currentNote.title, EditDescription: currentNote.description, EditTag: currentNote.tag });
    };

    const handleAddNote = () => {
        editNote(note.id, note.EditTitle, note.EditDescription, note.EditTag);
        refClose.current.click();
        props.showAlert("Updated note successfully", "success")
    }
    // On change function.
    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }
    return (
        <>
            <AddNote showAlert={ props.showAlert } />
            <button type="button" className="btn d-none btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" ref={ ref }>
                Launch demo modal
            </button>
            <div className="modal fade" id="exampleModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Note</h1>
                            <button ref={ refClose } type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="mb-3 row">
                                <label htmlFor="title" className="col-sm-2 col-form-label">Title</label>
                                <div className="col-sm-12">
                                    <input type="text" className="form-control" id="EditTitle" name="EditTitle" placeholder="Title" minLength={ 5 } required value={ note.EditTitle } onChange={ onChange } />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label htmlFor="description" className="col-sm-2 col-form-label">Description</label>
                                <div className="col-sm-12">
                                    <input type="text" className="form-control" id="EditDescription" name="EditDescription" value={ note.EditDescription } minLength={ 5 } required onChange={ onChange } />
                                </div>
                            </div>
                            <div className="mb-3 row">
                                <label htmlFor="tag" className="col-sm-2 col-form-label">Tag</label>
                                <div className="col-sm-12">
                                    <input type="text" className="form-control" id="EditTag" name="EditTag" value={ note.EditTag } onChange={ onChange } />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button disabled={ note.EditTitle.length < 5 || note.EditDescription.length < 5 } onClick={ handleAddNote } type="button" className="btn btn-primary">Updated Note</button>
                        </div>
                    </div>
                </div>
            </div>
            <h2 className="mb-2">Your Notes</h2>
            <div className="row">
                { notes.length === 0 && "No notes to displayed." }
                { notes.map((notes) => {
                    return <NoteItem key={ notes._id } showAlert={ props.showAlert } note={ notes } updateNote={ updateNote } />
                }) }
            </div>
        </>
    )
}

export default Notes
