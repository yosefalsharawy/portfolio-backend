const Contact = require('../models/contact.model');

exports.addContact = async (req, res) => {
	try {
		const { name, email, message } = req.body;

		const newMessage = await Contact.create({
			name,
			email,
			message,
		});
		res.status(201).json(newMessage);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

exports.getContacts = async (req, res) => {
	try {
		const messages = await Contact.find();
		res.status(200).json(messages);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
