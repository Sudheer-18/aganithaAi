const { z } = require('zod');

const createPasteSchema = z.object({
  content: z.string({
    error: 'Content is required',
  }).refine((value) => value.trim().length > 0, 'Content cannot be empty')
    .refine((value) => Buffer.byteLength(value, 'utf8') <= 100 * 1024, 'Content must be 100 KB or less'),
  expiresIn: z.number().int().positive().optional(),
  maxViews: z.number().int().positive().optional(),
});

const allowedExpirationSeconds = new Set([600, 3600, 86400, 604800, 2592000]);

function validateCreatePaste(body) {
  const parsed = createPasteSchema.safeParse(body);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message || 'Invalid request' };
  }
  if (parsed.data.expiresIn !== undefined && !allowedExpirationSeconds.has(parsed.data.expiresIn)) {
    return { success: false, message: 'Invalid expiration value' };
  }
  return { success: true, data: parsed.data };
}

module.exports = { validateCreatePaste };
