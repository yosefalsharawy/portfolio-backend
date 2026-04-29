const mongoose = require('mongoose');
const aboutSchema = mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			minlength: 3,
			maxlength: 20,
			trim: true,
		},
		desc: {
			type: String,
			required: true,
			minlength: 10,
			maxlength: 500,
			trim: true,
		},
		img: {
			type: String,
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model('About', aboutSchema);
