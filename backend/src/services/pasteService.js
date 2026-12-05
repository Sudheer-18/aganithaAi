const generateId = require('../utils/generateId');

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

async function createPaste(prisma, { content, expiresIn, maxViews }) {
  const slug = generateId();
  const expiresAt = expiresIn ? new Date(Date.now() + expiresIn * 1000) : null;

  return prisma.paste.create({
    data: { slug, content, expiresAt, maxViews: maxViews ?? null, viewCount: 0 },
  });
}

async function retrievePaste(prisma, slug) {
  if (!slug || !/^[A-Za-z0-9_-]{6,64}$/.test(slug)) {
    throw httpError(400, 'Invalid paste ID');
  }

  const paste = await prisma.paste.findUnique({ where: { slug } });
  if (!paste) throw httpError(404, 'Paste not found');
  if (paste.expiresAt && new Date(paste.expiresAt).getTime() <= Date.now()) {
    throw httpError(410, 'Paste has expired');
  }
  if (paste.maxViews !== null && paste.viewCount >= paste.maxViews) {
    throw httpError(410, 'Maximum view limit reached');
  }

  const now = new Date();
  const rows = await prisma.$queryRaw`
    UPDATE "pastes"
    SET "view_count" = "view_count" + 1
    WHERE "slug" = ${slug}
      AND ("expires_at" IS NULL OR "expires_at" > ${now})
      AND ("max_views" IS NULL OR "view_count" < "max_views")
    RETURNING "slug" AS "id", "content", "created_at" AS "createdAt",
              "expires_at" AS "expiresAt", "view_count" AS "viewCount",
              "max_views" AS "maxViews"
  `;

  if (!rows.length) {
    const latest = await prisma.paste.findUnique({ where: { slug } });
    if (!latest) throw httpError(404, 'Paste not found');
    if (latest.expiresAt && new Date(latest.expiresAt).getTime() <= Date.now()) {
      throw httpError(410, 'Paste has expired');
    }
    throw httpError(410, 'Maximum view limit reached');
  }

  const result = rows[0];
  return {
    id: result.id,
    content: result.content,
    createdAt: result.createdAt,
    expiresAt: result.expiresAt,
    viewCount: result.viewCount,
    maxViews: result.maxViews,
    remainingViews: result.maxViews === null ? null : Math.max(0, result.maxViews - result.viewCount),
  };
}

module.exports = { createPaste, retrievePaste };
