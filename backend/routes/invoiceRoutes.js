const express = require('express');
const invoiceController = require('../controllers/invoiceControllers');
const router = express.Router();


router.get('/', invoiceController.get)
router.post('/', invoiceController.post)

router.route('/:id')
    .get(invoiceController.getDetails)
    .put(invoiceController.update)
    .delete(invoiceController.delete)


module.exports = router