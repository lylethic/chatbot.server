import http from 'http';
import app from './app';
import { initRealtime } from './realtime';
import { initReminderPoller } from './schedulers/reminderPoller';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 5000;
const server = http.createServer(app);

// initialize realtime (socket.io) and return the IO instance
initRealtime(server);

server.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
