import fs from 'fs';
import path from 'path';
import { getSchemaForResource } from './simpleSchemaParser';

interface OpenAPIPath {
  [method: string]: {
    summary: string;
    description: string;
    tags: string[];
    parameters?: any[];
    requestBody?: any;
    responses: any;
  };
}

// Query parameters mapping cho từng resource
const queryParamsMap: Record<
  string,
  { name: string; type: string; description: string }[]
> = {
  Role: [
    {
      name: 'name',
      type: 'string',
      description: 'Filter by role name (contains)',
    },
    {
      name: 'description',
      type: 'string',
      description: 'Filter by description (contains)',
    },
    {
      name: 'isActive',
      type: 'string',
      description: 'Filter by active status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  User: [
    {
      name: 'email',
      type: 'string',
      description: 'Filter by email (contains)',
    },
    {
      name: 'username',
      type: 'string',
      description: 'Filter by username (contains)',
    },
    {
      name: 'fullName',
      type: 'string',
      description: 'Filter by full name (contains)',
    },
    {
      name: 'isActive',
      type: 'string',
      description: 'Filter by active status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Conversation: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'sessionId',
      type: 'string',
      description: 'Filter by session ID (contains)',
    },
    {
      name: 'intentName',
      type: 'string',
      description: 'Filter by intent name (contains)',
    },
    { name: 'language', type: 'string', description: 'Filter by language' },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Event: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'eventType',
      type: 'string',
      description: 'Filter by event type (contains)',
    },
    {
      name: 'title',
      type: 'string',
      description: 'Filter by title (contains)',
    },
    {
      name: 'location',
      type: 'string',
      description: 'Filter by location (contains)',
    },
    {
      name: 'startDate',
      type: 'string',
      description: 'Filter events from this date (ISO format)',
    },
    {
      name: 'endDate',
      type: 'string',
      description: 'Filter events until this date (ISO format)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Reminder: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'title',
      type: 'string',
      description: 'Filter by title (contains)',
    },
    {
      name: 'status',
      type: 'string',
      description: 'Filter by status (pending/completed/cancelled)',
    },
    {
      name: 'priority',
      type: 'string',
      description: 'Filter by priority (low/medium/high)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Notification: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'type',
      type: 'string',
      description: 'Filter by notification type (contains)',
    },
    {
      name: 'title',
      type: 'string',
      description: 'Filter by title (contains)',
    },
    {
      name: 'isRead',
      type: 'string',
      description: 'Filter by read status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Knowledge: [
    {
      name: 'category',
      type: 'string',
      description: 'Filter by category (contains)',
    },
    {
      name: 'question',
      type: 'string',
      description: 'Filter by question (contains)',
    },
    { name: 'language', type: 'string', description: 'Filter by language' },
    {
      name: 'isActive',
      type: 'string',
      description: 'Filter by active status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Automation: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'name',
      type: 'string',
      description: 'Filter by automation name (contains)',
    },
    {
      name: 'triggerType',
      type: 'string',
      description: 'Filter by trigger type (contains)',
    },
    {
      name: 'actionType',
      type: 'string',
      description: 'Filter by action type (contains)',
    },
    {
      name: 'isActive',
      type: 'string',
      description: 'Filter by active status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  AutomationExecution: [
    {
      name: 'automationId',
      type: 'string',
      description: 'Filter by automation ID',
    },
    {
      name: 'status',
      type: 'string',
      description: 'Filter by status (pending/running/success/failed)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  AppIntegration: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'appName',
      type: 'string',
      description: 'Filter by app name (contains)',
    },
    {
      name: 'appType',
      type: 'string',
      description: 'Filter by app type (contains)',
    },
    {
      name: 'isActive',
      type: 'string',
      description: 'Filter by active status (true/false)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  UserContext: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'contextKey',
      type: 'string',
      description: 'Filter by context key (contains)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  UserPreference: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'preferenceKey',
      type: 'string',
      description: 'Filter by preference key (contains)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  Analytics: [
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'eventName',
      type: 'string',
      description: 'Filter by event name (contains)',
    },
    {
      name: 'eventCategory',
      type: 'string',
      description: 'Filter by event category (contains)',
    },
    {
      name: 'sessionId',
      type: 'string',
      description: 'Filter by session ID (contains)',
    },
    {
      name: 'startDate',
      type: 'string',
      description: 'Filter from this date (ISO format)',
    },
    {
      name: 'endDate',
      type: 'string',
      description: 'Filter until this date (ISO format)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
  SystemLog: [
    {
      name: 'level',
      type: 'string',
      description: 'Filter by log level (debug/info/warn/error)',
    },
    {
      name: 'source',
      type: 'string',
      description: 'Filter by source (contains)',
    },
    { name: 'userId', type: 'string', description: 'Filter by user ID' },
    {
      name: 'requestId',
      type: 'string',
      description: 'Filter by request ID (contains)',
    },
    {
      name: 'startDate',
      type: 'string',
      description: 'Filter from this date (ISO format)',
    },
    {
      name: 'endDate',
      type: 'string',
      description: 'Filter until this date (ISO format)',
    },
    { name: 'q', type: 'string', description: 'Search across all text fields' },
  ],
};

// Tool để tự động generate OpenAPI paths từ controllers
class ControllerToOpenApiConverter {
  // Get schema by resource name and action - using schema mapping
  getSchemaByAction(
    resourceName: string,
    action: 'Create' | 'Update' | 'Query'
  ): any {
    if (action === 'Create') {
      const schema = getSchemaForResource(resourceName, 'create');
      console.log(`✅ Using ${resourceName} Create Schema`);
      return schema;
    }
    if (action === 'Update') {
      const schema = getSchemaForResource(resourceName, 'update');
      console.log(`✅ Using ${resourceName} Update Schema`);
      return schema;
    }
    return null;
  }

  // Scan controllers directory và generate paths
  scanControllers(controllersDir: string): any {
    const files = fs.readdirSync(controllersDir);
    const paths: any = {};

    files.forEach((file) => {
      if (file.endsWith('.ts') && file !== 'index.ts') {
        const controllerName = file.replace('.ts', '');
        const resourceName = this.getResourceName(controllerName);

        console.log(`📂 Processing controller: ${controllerName}`);

        // Generate standard CRUD operations
        const basePath = `/api/${this.kebabCase(resourceName)}`;

        paths[basePath] = {
          get: this.generateListOperation(resourceName),
          post: this.generateCreateOperation(resourceName),
        };

        paths[`${basePath}/{id}`] = {
          get: this.generateGetOperation(resourceName),
          put: this.generateUpdateOperation(resourceName),
          delete: this.generateDeleteOperation(resourceName),
        };
      }
    });

    return paths;
  }

  private getResourceName(controllerName: string): string {
    // userContext -> UserContext
    // user -> User
    return controllerName.charAt(0).toUpperCase() + controllerName.slice(1);
  }

  private kebabCase(str: string): string {
    // UserContext -> user-contexts
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .toLowerCase()
      .replace(/context$/, 'contexts')
      .replace(/([^s])$/, '$1s'); // Add 's' if not ends with 's'
  }

  private generateListOperation(resourceName: string) {
    // Base pagination parameters
    const baseParams = [
      {
        name: 'limit',
        in: 'query',
        schema: { type: 'string' },
        description: 'Number of items to return (default: 20)',
      },
      {
        name: 'cursor',
        in: 'query',
        schema: { type: 'string' },
        description: 'Pagination cursor (same as "after")',
      },
      {
        name: 'after',
        in: 'query',
        schema: { type: 'string' },
        description:
          'Cursor for forward pagination - fetch items after this ID',
      },
      {
        name: 'before',
        in: 'query',
        schema: { type: 'string' },
        description:
          'Cursor for backward pagination - fetch items before this ID',
      },
      {
        name: 'orderBy',
        in: 'query',
        schema: { type: 'string' },
        description: 'Sort field and direction (e.g., "createdAt:desc")',
      },
    ];

    // Add resource-specific query parameters
    const resourceParams = queryParamsMap[resourceName] || [];
    const additionalParams = resourceParams.map((p) => ({
      name: p.name,
      in: 'query',
      schema: { type: p.type },
      description: p.description,
    }));

    return {
      summary: `List ${resourceName.toLowerCase()}s`,
      description: `Get list of ${resourceName.toLowerCase()}s with pagination and filtering`,
      tags: [resourceName + 's'],
      parameters: [...baseParams, ...additionalParams],
      responses: {
        '200': {
          description: `List of ${resourceName.toLowerCase()}s`,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  data: {
                    type: 'array',
                    items: { type: 'object' },
                  },
                  message: { type: 'string' },
                  statusCode: { type: 'number' },
                  nextCursor: { type: 'string' },
                  prevCursor: { type: 'string' },
                },
              },
            },
          },
        },
      },
    };
  }

  private generateCreateOperation(resourceName: string) {
    const createSchema = this.getSchemaByAction(resourceName, 'Create');

    return {
      summary: `Create ${resourceName.toLowerCase()}`,
      description: `Create a new ${resourceName.toLowerCase()}`,
      tags: [resourceName + 's'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema || {
              type: 'object',
              description: `Schema for creating ${resourceName.toLowerCase()}`,
            },
          },
        },
      },
      responses: {
        '201': {
          description: `${resourceName} created successfully`,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  data: { type: 'object' },
                  statusCode: { type: 'number' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request - validation error',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  error: { type: 'string' },
                  statusCode: { type: 'number' },
                },
              },
            },
          },
        },
      },
    };
  }

  private generateGetOperation(resourceName: string) {
    return {
      summary: `Get ${resourceName.toLowerCase()} by ID`,
      description: `Retrieve a specific ${resourceName.toLowerCase()} by its ID`,
      tags: [resourceName + 's'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: `${resourceName} ID`,
        },
      ],
      responses: {
        '200': {
          description: `${resourceName} retrieved successfully`,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  data: { type: 'object' },
                  statusCode: { type: 'number' },
                },
              },
            },
          },
        },
        '404': {
          description: `${resourceName} not found`,
        },
      },
    };
  }

  private generateUpdateOperation(resourceName: string) {
    const updateSchema = this.getSchemaByAction(resourceName, 'Update');

    return {
      summary: `Update ${resourceName.toLowerCase()}`,
      description: `Update an existing ${resourceName.toLowerCase()}`,
      tags: [resourceName + 's'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: `${resourceName} ID`,
        },
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: updateSchema || {
              type: 'object',
              description: `Schema for updating ${resourceName.toLowerCase()}`,
            },
          },
        },
      },
      responses: {
        '200': {
          description: `${resourceName} updated successfully`,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  data: { type: 'object' },
                  statusCode: { type: 'number' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request - validation error',
        },
        '404': {
          description: `${resourceName} not found`,
        },
      },
    };
  }

  private generateDeleteOperation(resourceName: string) {
    return {
      summary: `Delete ${resourceName.toLowerCase()}`,
      description: `Soft delete a ${resourceName.toLowerCase()}`,
      tags: [resourceName + 's'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: `${resourceName} ID`,
        },
      ],
      responses: {
        '200': {
          description: `${resourceName} deleted successfully`,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  data: { type: 'object' },
                  statusCode: { type: 'number' },
                },
              },
            },
          },
        },
        '404': {
          description: `${resourceName} not found`,
        },
      },
    };
  }

  // Generate complete OpenAPI document
  generateFullDocument() {
    const controllersDir = path.join(__dirname, '../controllers');
    const generatedPaths = this.scanControllers(controllersDir);

    // Create complete OpenAPI document
    const fullDocument = {
      openapi: '3.0.0',
      info: {
        title: 'AI Chatbot Server API',
        description:
          'Auto-generated API documentation for AI Chatbot Server with detailed schemas',
        version: '1.0.0',
        contact: {
          name: 'API Support',
          email: 'support@chatbot.ai',
        },
      },
      servers: [
        {
          url: 'http://localhost:4000',
          description: 'Development server',
        },
      ],
      paths: generatedPaths,
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
        schemas: {
          Error: {
            type: 'object',
            properties: {
              message: { type: 'string' },
              error: { type: 'string' },
              statusCode: { type: 'number' },
            },
          },
          Success: {
            type: 'object',
            properties: {
              message: { type: 'string' },
              data: { type: 'object' },
              statusCode: { type: 'number' },
            },
          },
        },
      },
    };

    return fullDocument;
  }
}

// Export converter instance
const converter = new ControllerToOpenApiConverter();

// Export function để sử dụng từ scripts
export const generateAutoDocument = () => {
  console.log('🚀 Generated paths for controllers:');
  const document = converter.generateFullDocument();
  console.log(Object.keys(document.paths));
  return document;
};

export default converter;
