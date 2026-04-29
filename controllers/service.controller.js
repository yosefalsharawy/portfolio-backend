const Service = require('../models/sevice.model');

exports.addService = async (req, res) => {
	try {
		const { title, desc } = req.body;
		const newService = await Service.create({
			title,
			desc,
		});
		res.status(200).json(newService);
	} catch (err) {
		res.status(500).json({ Error: err });
	}
};

exports.getServices = async (req, res) => {
	try {
		const services = await Service.find();
		res.status(200).json(services);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

exports.editService = async (req, res) => {
	try {
		const { title, desc } = req.body;
		const newService = await Service.findByIdAndUpdate(
			req.params.id,
			{ title, desc },
			{ new: true },
		);
		res.status(200).json(newService);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
