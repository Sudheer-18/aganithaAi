const request = require('supertest');

jest.mock('../src/config/database', () => ({
  paste: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
  $queryRaw: jest.fn(),
  $disconnect: jest.fn(),
}));

const prisma = require('../src/config/database');
const app = require('../src/app');

beforeEach(() => {
  jest.clearAllMocks();
  prisma.paste.create.mockReset();
  prisma.paste.findUnique.mockReset();
  prisma.$queryRaw.mockReset();
  process.env.FRONTEND_URL = 'http://localhost:3000';
});

test('creates a paste', async () => {
  process.env.FRONTEND_URL = 'http://localhost:3000/';
  prisma.paste.create.mockResolvedValue({ slug: 'Abcd1234_xyz', viewCount: 0 });
  const res = await request(app).post('/api/pastes').send({ content: 'Hello World' });
  expect(res.status).toBe(201);
  expect(res.body.success).toBe(true);
  expect(res.body.data.url).toBe('http://localhost:3000/paste/Abcd1234_xyz');
});

test('allows CORS preflight when the configured frontend URL ends with a slash', async () => {
  process.env.FRONTEND_URL = 'https://frontend-mu-eight-jcexxic1vh.vercel.app/';
  const res = await request(app)
    .options('/api/pastes')
    .set('Origin', 'https://frontend-mu-eight-jcexxic1vh.vercel.app')
    .set('Access-Control-Request-Method', 'POST')
    .set('Access-Control-Request-Headers', 'content-type');

  expect(res.status).toBe(204);
  expect(res.headers['access-control-allow-origin']).toBe('https://frontend-mu-eight-jcexxic1vh.vercel.app');
});

test('retrieves a paste', async () => {
  const now = new Date();
  prisma.paste.findUnique.mockResolvedValue({ slug: 'Abcd1234_xyz', expiresAt: null, maxViews: null, viewCount: 0 });
  prisma.$queryRaw.mockResolvedValue([{ id: 'Abcd1234_xyz', content: 'Hello', createdAt: now, expiresAt: null, viewCount: 1, maxViews: null }]);
  const res = await request(app).get('/api/pastes/Abcd1234_xyz');
  expect(res.status).toBe(200);
  expect(res.body.data.content).toBe('Hello');
});

test('creates a paste without expiration', async () => {
  prisma.paste.create.mockResolvedValue({ slug: 'NoExpire123', expiresAt: null });
  const res = await request(app).post('/api/pastes').send({ content: 'No expiry' });
  expect(res.status).toBe(201);
});

test('creates a paste with time expiration', async () => {
  prisma.paste.create.mockImplementation(async ({ data }) => ({ slug: 'Timed123456', ...data }));
  const res = await request(app).post('/api/pastes').send({ content: 'Timed', expiresIn: 3600 });
  expect(res.status).toBe(201);
  expect(prisma.paste.create.mock.calls[0][0].data.expiresAt).toBeInstanceOf(Date);
});

test('creates a paste with view expiration', async () => {
  prisma.paste.create.mockImplementation(async ({ data }) => ({ slug: 'Views123456', ...data }));
  const res = await request(app).post('/api/pastes').send({ content: 'Views', maxViews: 5 });
  expect(res.status).toBe(201);
  expect(prisma.paste.create.mock.calls[0][0].data.maxViews).toBe(5);
});

test('retrieves a one-view paste successfully', async () => {
  prisma.paste.findUnique.mockResolvedValue({ slug: 'OneView1234', expiresAt: null, maxViews: 1, viewCount: 0 });
  prisma.$queryRaw.mockResolvedValue([{ id: 'OneView1234', content: 'once', createdAt: new Date(), expiresAt: null, viewCount: 1, maxViews: 1 }]);
  const res = await request(app).get('/api/pastes/OneView1234');
  expect(res.status).toBe(200);
});

test('rejects a second request for a one-view paste', async () => {
  prisma.paste.findUnique.mockResolvedValue({ slug: 'OneView1234', expiresAt: null, maxViews: 1, viewCount: 1 });
  const res = await request(app).get('/api/pastes/OneView1234');
  expect(res.status).toBe(410);
  expect(res.body.message).toMatch(/view limit/i);
});

test('rejects expired pastes', async () => {
  prisma.paste.findUnique.mockResolvedValue({ slug: 'Expired1234', expiresAt: new Date(Date.now() - 1000), maxViews: null, viewCount: 0 });
  const res = await request(app).get('/api/pastes/Expired1234');
  expect(res.status).toBe(410);
  expect(res.body.message).toMatch(/expired/i);
});

test('rejects invalid create requests', async () => {
  const res = await request(app).post('/api/pastes').send({ content: 'bad', expiresIn: 999 });
  expect(res.status).toBe(400);
});

test('rejects empty content', async () => {
  const res = await request(app).post('/api/pastes').send({ content: '   ' });
  expect(res.status).toBe(400);
});

test('rejects missing paste IDs', async () => {
  const res = await request(app).get('/api/pastes/not_found');
  expect([400, 404]).toContain(res.status);
});

test('does not exceed maxViews under concurrent requests', async () => {
  let count = 0;
  prisma.paste.findUnique.mockImplementation(async () => ({ slug: 'Concurrent1', expiresAt: null, maxViews: 5, viewCount: count }));
  prisma.$queryRaw.mockImplementation(async () => {
    if (count >= 5) return [];
    count += 1;
    return [{ id: 'Concurrent1', content: 'safe', createdAt: new Date(), expiresAt: null, viewCount: count, maxViews: 5 }];
  });
  const responses = await Promise.all(Array.from({ length: 20 }, () => request(app).get('/api/pastes/Concurrent1')));
  const successful = responses.filter((res) => res.status === 200).length;
  expect(successful).toBeLessThanOrEqual(5);
});

test('handles database errors', async () => {
  prisma.paste.findUnique.mockRejectedValue(new Error('database unavailable'));
  const res = await request(app).get('/api/pastes/Database123');
  expect(res.status).toBe(500);
  expect(res.body.success).toBe(false);
});
