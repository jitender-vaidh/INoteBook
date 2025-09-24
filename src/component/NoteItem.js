import React, { useContext } from 'react';
import NoteContext from '../context/notes/NoteContext';

function NoteItem(props) {
    const context = useContext(NoteContext);
    const { deleteNote } = context;
    const { note, updateNote } = props;
    return (
        <div className='col-md-4 mb-4'>
            <div className="card position-relative h-100">
                <span className="position-absolute badge rounded-pill bg-info" style={ { left: "100%", top: "0", transform: 'translate(-100%, -15px)' } }>
                    { note.tag }
                </span>
                <div className="card-body">
                    <h5 className="card-title">{ note.title }</h5>
                    <p className="card-text">{ note.description }</p>
                </div>
                <div className="px-3 pb-3 d-flex justify-content-between align-item-center">
                    <button className="btn btn-warning btn-sm" onClick={ () => { updateNote(note) } }>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={ () => { deleteNote(note._id); props.showAlert("Deleting note successfully", "success") } }>Delete</button>
                </div>
            </div>
        </div>
    )
}

export default NoteItem
