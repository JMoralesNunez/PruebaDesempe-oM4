const express = require('express');
const transactionController = require('../controllers/transactionController.js');
const router = express.Router();


router.get('/', transactionController.get)
router.post('/', transactionController.post)

router.route('/:id')
    .get(transactionController.getDetails)


module.exports = router