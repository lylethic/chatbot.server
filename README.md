## Reminders Scheduling & Notifications

The project uses a MySQL-polling scheduler to schedule and fire reminders — no Redis or additional database required.

- Reminders are persisted in MySQL as usual and a `firedAt` column marks whether a reminder has been fired.
- A background poller (`src/schedulers/reminderPoller.ts`) periodically checks MySQL for due reminders and processes them.
- When a reminder fires, a `reminder:fired` event is emitted to the user's socket and a `Notification` record is persisted in MySQL.

To run integration tests locally:

```powershell
pnpm test
```

# Chatbot Server (TypeScript + Prisma)

Minimal backend scaffold to manage users, reminders, events, automations, knowledge base and more. IDs in models are UUIDv7 and are generated on the application side.

## Setup

1. Copy `.env.example` to `.env` and update `DATABASE_URL` to your MySQL connection.
2. Install dependencies:

```powershell
npm install
```

3. Generate prisma client and run migrations:

```powershell
npm run prisma:generate
npm run prisma:migrate
```

4. Seed initial data (optional):

```powershell
npm run prisma:seed
```

5. Run in dev mode:

```powershell
pnpm run openapi:auto
pnpm run dev:auto
```

6. Swagger docs: http://localhost:4000/api-docs

## Notes

- UUID v7 generation requires Node 20+ or the `uuid` package.
- Prisma schema defines strings for IDs. The server sets IDs using uuidv7 for consistent ids.
- Prisma schema defines strings for IDs. The server sets IDs using uuidv7 for consistent ids.
- Prisma uses a shadow database for migrations. If you run into a `P3014` (shadow DB) error, either grant the migrating user the ability to create databases, pre-create a shadow database and grant access to your user, or set `DATABASE_URL` in your `.env` to point to a database (and user) Prisma can use as a shadow DB.

Example SQL commands (run as a root/admin user) to create a shadow DB and give access to `aiuser`:

```sql
CREATE DATABASE IF NOT EXISTS ai_assistant_shadow;
GRANT ALL PRIVILEGES ON ai_assistant_shadow.* TO 'aiuser'@'localhost';
FLUSH PRIVILEGES;
```

Example `.env` entries:

```
DATABASE_URL="mysql://aiuser:aiuser_password@localhost:3306/ai_assistant"
```

If your MySQL grants are only for `aiuser@127.0.0.1`, change the host accordingly, or grant both `aiuser@localhost` and `aiuser@127.0.0.1`.

## API Filters and Pagination

All GET list endpoints support these query params for filtering/pagination:

- `limit` (number) - number of items to return (default 20)
- `offset` (number) - offset (default 0)
- `orderBy` (string) - field:asc|desc (e.g., `createdAt:desc`)
- `userId` - filter by user id where applicable
- `isDeleted`, `isActive` - boolean filters
- `q` - generic text search (applies to text fields)
- `startDate`, `endDate` - filter by createdAt date range

Example:

```powershell
# Get reminders for user with pagination and sorting
curl "http://localhost:4000/api/reminders?userId=<uuid>&limit=10&offset=0&orderBy=reminderTime:asc"
```

## Realtime (WebSocket) Support

This project includes a simple Socket.IO integration for realtime events. It supports broadcasting reminders and notifications to clients.

Environment variables:

No external DBs are required by the default configuration. To scale sockets across multiple instances consider a suitable adapter (e.g., Redis or other broker) managed by your infrastructure team — this project does not require or configure that by default.

Server initialization: the realtime server is automatically created in `src/index.ts` and listens on the same port as Express.

Authentication endpoints

- POST /api/auth/register : create a new user. Body: { email, username, password }
- POST /api/auth/login : login with { identifier (email or username), password } returns { token, user }
- Authorization: pass header `Authorization: Bearer <token>` to authenticated endpoints

Example: register and login

```powershell
curl -X POST -H "Content-Type: application/json" -d '{"email":"alice@localhost","username":"alice","password":"pass123"}' http://localhost:5000/api/auth/register
# returns user & token
curl -X POST -H "Content-Type: application/json" -d '{"identifier":"alice","password":"pass123"}' http://localhost:5000/api/auth/login
```

```js
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000', {
  path: '/ws',
  auth: { token: 'JWT_TOKEN_HERE' },
});

// Listen to an event
socket.on('reminder:created', (payload) => {
  console.log('New reminder', payload);
});

// Join a conversation (server will add to room)
socket.emit('joinConversation', 'CONVERSATION_ID');
```

Server emits:

- `reminder:created` (to `user:<userId>` room)
- `reminder:updated` (to `user:<userId>` room)
- `reminder:deleted` (to `user:<userId>` room)

You can broadcast notifications using the `notifyUser` provider: `src/providers/notificationProvider.ts`.

For production-scale deployments, ensure your load balancer supports sticky sessions or use a socket adapter managed in your infrastructure. This code does not require any additional DBs by default.
