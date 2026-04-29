const express = require('express');
const router = express.Router();
const {
	addService,
	getServices,
	editService,
} = require('../controllers/service.controller');

router.post('/', addService);

router.get('/', getServices);

router.put('/:id', editService);

module.exports = router;
