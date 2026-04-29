const express = require('express');
const router = express.Router();
const { upload } = require('../middlewares/upload.middleware');
const {
	addProject,
	getProjects,
	editProject,
} = require('../controllers/project.controller');

router.get('/', getProjects);

router.post('/', upload.single('img'), addProject);

router.put('/:id', upload.single('img'), editProject);

module.exports = router;
