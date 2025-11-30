import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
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

// Setup Swagger Documentation - Auto-generation only
try {
  const { generateAutoDocument } = require('./utils/autoGenerateOpenApiSimple');
  const autoDocument = generateAutoDocument();
  app.use(
    '/swagger/index.html',
    swaggerUi.serve,
    swaggerUi.setup(autoDocument, {
      customSiteTitle: 'Chatbot API Documentation (Auto-Generated)',
      customCss: '.swagger-ui .topbar { display: none }',
    })
  );
  console.log('🤖 Using auto-generated OpenAPI documentation (30+ endpoints)');
} catch (error) {
  console.error('❌ Auto-generation failed:', error);
  console.log('💡 Run "npm run openapi:auto" to generate docs');

  // Simple fallback without swagger-jsdoc to avoid YAML errors
  const fallbackDoc = {
    openapi: '3.0.0',
    info: {
      title: 'Chatbot API',
      version: '1.0.0',
      description:
        'Auto-generation currently unavailable. Run "npm run openapi:auto" first.',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 4000}`,
      },
    ],
    paths: {
      '/health': {
        get: {
          summary: 'Health check',
          responses: {
            '200': {
              description: 'Server is running',
            },
          },
        },
      },
    },
  };

  app.use('/swagger/index.html', swaggerUi.serve, swaggerUi.setup(fallbackDoc));
  console.log('📝 Using minimal fallback documentation');
}

app.use('/api', routes);
app.use('/public', express.static(path.join(__dirname, '../public')));

import { sendSuccess } from './utils/response';
app.get('/health', (_req, res) => sendSuccess(res, { ok: true }, 'OK', 'OK'));

// Add error handler
app.use(errorHandler);

export default app;
