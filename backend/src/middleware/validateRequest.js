const { validateCreatePaste } = require('../validators/pasteValidator');

function validatePasteRequest(req, res, next) {
  const result = validateCreatePaste(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, message: result.message });
  }
  req.validatedBody = result.data;
  next();
}

module.exports = validatePasteRequest;
