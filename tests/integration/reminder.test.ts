// @ts-nocheck
import http from 'http';
import request from 'supertest';
import { io as Client } from 'socket.io-client';
import app from '../../src/app';
import prisma from '../../src/config/prisma';
import { initRealtime } from '../../src/realtime';
import { initReminderPoller } from '../../src/schedulers/reminderPoller';
import { generateId } from '../../src/utils/generateId';
import jwt from 'jsonwebtoken';

let server: http.Server;
let client: any;

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

beforeAll(async () => {
  server = http.createServer(app);
  initRealtime(server);
  await initReminderPoller(500); // poll every 500ms for faster test
  await new Promise<void>((resolve) => server.listen(0, () => resolve()));
});

afterAll(async () => {
  if (client) client.disconnect();
  await prisma.$disconnect();
  server.close();
});

describe('Reminder scheduling', () => {
  it('should emit reminder created and fired events', async (done) => {
    // Create a test user
    const userId = generateId();
    const user = await prisma.user.create({
      data: {
        id: userId,
        email: 'test@' + userId + '.localhost',
        username: 'testuser-' + userId,
        passwordHash: 'xxx',
      },
    });
    const token = jwt.sign({ id: user.id }, JWT_SECRET);

    const address = server.address() as any;
    const url = `http://127.0.0.1:${address.port}`;

    client = Client(url, { path: '/ws', auth: { token } });

    let createdReceived = false;
    let firedReceived = false;

    client.on('connect', () => {
      // create a reminder due in 2 seconds
      request(url)
        .post('/api/reminders')
        .send({
          userId: user.id,
          title: 'Test',
          reminderTime: new Date(Date.now() + 2000).toISOString(),
        })
        .end((err, res) => {
          if (err) return done(err);
        });
    });

    client.on('reminder:created', (payload) => {
      createdReceived = true;
      console.log('created', payload);
    });

    client.on('reminder:fired', (payload) => {
      firedReceived = true;
      console.log('fired', payload);
    });

    // wait up to 6 seconds for events
    setTimeout(async () => {
      expect(createdReceived).toBe(true);
      expect(firedReceived).toBe(true);
      // cleanup
      await prisma.reminder.deleteMany({ where: { userId: user.id } });
      await prisma.user.delete({ where: { id: user.id } });
      done();
    }, 6000);
  });
});
