const About = require('../models/about.model');
exports.addAbout = async (req, res) => {
	try {
		const { title, desc } = req.body;
		const imgURL = req.file.filename;
		//about should be only one paragraph, so we need to check it!
		const existing = await About.findOne();
		if (existing) {
			return res.status(400).json({ error: 'About already exists' });
		}
		const newAbout = await About.create({
			title,
			desc,
			img: imgURL,
		});
		res.status(200).json(newAbout);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

exports.getAbout = async (req, res) => {
	try {
		const newAbout = await About.find();
		res.status(200).json(newAbout);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

exports.editAbout = async (req, res) => {
	try {
		const { title, desc } = req.body;
		const imgURL = req.file.filename;
		const newAbout = await About.findByIdAndUpdate(
			req.params.id,
			{ title, desc, img: imgURL },
			{ new: true },
		);
		res.status(200).json(newAbout);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
