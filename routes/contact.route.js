const express = require('express');
const router = express.Router();
const {
	addContact,
	getContacts,
} = require('../controllers/contact.controller');

// POST message
router.post('/', addContact);

// GET messages
router.get('/', getContacts);

module.exports = router;
