const mongoose = require('mongoose');
const serviceSchema = mongoose.Schema(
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
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model('Service', serviceSchema);
