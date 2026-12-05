const pasteService = require('../services/pasteService');
const prisma = require('../config/database');
const getFrontendUrl = require('../config/frontendUrl');

async function createPaste(req, res, next) {
  try {
    const paste = await pasteService.createPaste(prisma, req.validatedBody);
    const frontendUrl = getFrontendUrl();
    res.status(201).json({
      success: true,
      data: { id: paste.slug, url: `${frontendUrl}/paste/${paste.slug}` },
    });
  } catch (error) {
    next(error);
  }
}

async function retrievePaste(req, res, next) {
  try {
    const paste = await pasteService.retrievePaste(prisma, req.params.id);
    res.status(200).json({ success: true, data: paste });
  } catch (error) {
    next(error);
  }
}

module.exports = { createPaste, retrievePaste };
