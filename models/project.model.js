const mongoose = require('mongoose');
const projectSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
		},
		description: {
			type: String,
			required: true,
		},
		img: {
			type: String,
			required: true,
		},
		technologies: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true },
);

module.exports = new mongoose.model('Project', projectSchema);
