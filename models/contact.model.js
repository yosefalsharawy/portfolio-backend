const mongoose = require('mongoose');
const contactSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			minlength: 3,
			maxlength: 20,
			trim: true,
		},
		email: {
			type: String,
			required: true,
			match: /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/gm,
			lowercase: true,
			trim: true,
		},
		message: {
			type: String,
			required: true,
			trim: true,
			minlength: 10,
			maxlength: 700,
		},
	},
	{ timestamps: true },
);

module.exports = mongoose.model('Contact', contactSchema);
