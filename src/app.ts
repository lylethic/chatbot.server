import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import routes from './routes';
import path from 'path';
import { errorHandler } from './middleware/errorHandler';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Chatbot API',
      version: '1.0.0',
      description: 'APIs to manage chatbot tasks and user data',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 4000}`,
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
});

app.use('/swagger/index.html', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', routes);
app.use('/public', express.static(path.join(__dirname, '../public')));

import { sendSuccess } from './utils/response';
app.get('/health', (_req, res) => sendSuccess(res, { ok: true }, 'OK', 'OK'));

// Add error handler
app.use(errorHandler);

export default app;
