const express = require('express');
const pasteController = require('../controllers/pasteController');
const validatePasteRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post('/', validatePasteRequest, pasteController.createPaste);
router.get('/:id', pasteController.retrievePaste);

module.exports = router;
