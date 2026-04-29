const Project = require('../models/project.model');

exports.getProjects = async (req, res) => {
	try {
		const myProjects = await Project.find();
		res.status(200).json(myProjects);
	} catch (err) {
		res.status(500).json({ Error: err });
	}
};

exports.addProject = async (req, res) => {
	try {
		const { title, description, img, technologies } = req.body;
		const imgURL = req.file.filename;
		const myProject = await Project.create({
			title,
			description,
			img: imgURL,
			technologies,
		});
		res.status(200).json(myProject);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

exports.editProject = async (req, res) => {
	try {
		const { title, description, img, technologies } = req.body;
		const imgURL = req.file.filename;
		const myProject = await Project.findByIdAndUpdate(
			req.params.id,
			{ title, description, img: imgURL, technologies },
			{ new: true },
		);
		res.status(200).json(myProject);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
