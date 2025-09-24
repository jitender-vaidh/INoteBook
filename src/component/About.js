import React, { useContext } from 'react'
import NoteContext from '../context/notes/NoteContext'

const About = () => {
    const a = useContext(NoteContext);
    return (
        <div>
            This is my About { a.name }.
        </div>
    )
}

export default About
