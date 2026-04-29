const express = require('express');
const router = express.Router();
const { upload } = require('../middlewares/upload.middleware');
const {
	addAbout,
	getAbout,
	editAbout,
} = require('../controllers/about.controller');

router.post('/', upload.single('img'), addAbout);

router.get('/', getAbout);

router.put('/:id', upload.single('img'), editAbout);

module.exports = router;
