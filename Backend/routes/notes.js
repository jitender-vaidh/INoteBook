const express = require('express');
const router = express.Router();
const fetchUser = require('../middleware/fetchuser');
const Note = require('../Models/Notes');
const { body, validationResult } = require('express-validator');
const { findById } = require('../Models/User');

// ROUTE 1: Get all the Notes using: GET "/api/notes/fetchAllNotes", Login required.
router.get('/fetchAllNotes', fetchUser, async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id })
        res.json(notes);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})
// ROUTE 2: Add a new note using: POST "/api/notes/addNote", Login required.
router.post('/addNote', fetchUser, [
    body('title', 'title must be at least 5 characters.').isLength({ min: 5 }),
    body('description', 'description must be at least 10 characters.').isLength({ min: 10 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        const { title, description, tag } = req.body;
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const note = new Note({
            title,
            description,
            tag,
            user: req.user.id
        })
        const savedNote = await note.save();
        res.json(savedNote);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})

// ROUTE 3: Update existing Notes using: GET "/api/notes/updateNote", Login required.
router.put('/updateNote/:id', fetchUser, async (req, res) => {
    const { title, description, tag } = req.body;
    // Create a newNote object.
    try {
        const newNote = {};
        if (title) { newNote.title = title };
        if (description) { newNote.description = description };
        if (tag) { newNote.tag = tag };

        // find the note to be updated and update it.
        let note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).send('Not found')
        };

        if (note.user.toString() !== req.user.id) {
            return res.status(401).send('Note Allowed')
        };

        note = await Note.findByIdAndUpdate(req.params.id, { $set: newNote }, { note: true });
        res.json({ note });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})

// ROUTE 4: Delete existing Notes using: DELETE "/api/notes/deleteNote", Login required.
router.delete('/deleteNote/:id', fetchUser, async (req, res) => {
    // find the note to be deleted and delete it.
    try {
        let note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).send('Not found')
        };
        // Allow deletion only if user owns this note.
        if (note.user.toString() !== req.user.id) {
            return res.status(401).send('Note Allowed')
        };

        note = await Note.findByIdAndDelete(req.params.id);
        res.json({ "Success": "Note has been deleted.", note: note });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal server error");
    }
})
module.exports = router