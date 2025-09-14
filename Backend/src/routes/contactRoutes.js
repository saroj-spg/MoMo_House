const express = require('express');
const router = express.Router();
const { contact, getContact } = require('../controllers/contactController');

// Route to create a contact
router.post('/create', contact);

// Route to get all contacts
router.get('/', getContact);

module.exports = router;
