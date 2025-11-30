import fs from 'fs';
import path from 'path';

// Utility để convert Zod type thành OpenAPI schema
const zodTypeToOpenApiSchema = (zodSchema: any): any => {
  console.log(
    `🔬 Converting Zod schema, typeName: ${zodSchema._def?.typeName}`
  );

  if (!zodSchema || !zodSchema._def) {
    console.log(`⚠️ No _def found`);
    return { type: 'object' };
  }

  const zodType = zodSchema._def.typeName;

  switch (zodType) {
    case 'ZodObject':
      console.log(`📋 Processing ZodObject`);
      const properties: any = {};
      const required: string[] = [];
      const shape = zodSchema._def.shape();

      console.log(`🔍 Shape keys:`, Object.keys(shape));

      Object.keys(shape).forEach((key) => {
        const field = shape[key];
        console.log(
          `  📝 Processing field: ${key}, typeName: ${field._def?.typeName}`
        );
        properties[key] = zodTypeToOpenApiSchema(field);

        // Check if field is required (not optional)
        if (
          !field._def.typeName?.includes('Optional') &&
          !field.isOptional?.()
        ) {
          required.push(key);
        }
      });

      return {
        type: 'object',
        properties,
        required: required.length > 0 ? required : undefined,
      };

    case 'ZodString':
      const stringSchema: any = { type: 'string' };
      // Add min/max length constraints
      zodSchema._def.checks?.forEach((check: any) => {
        if (check.kind === 'min') stringSchema.minLength = check.value;
        if (check.kind === 'max') stringSchema.maxLength = check.value;
      });
      return stringSchema;

    case 'ZodNumber':
      return { type: 'number' };

    case 'ZodBoolean':
      return { type: 'boolean' };

    case 'ZodArray':
      return {
        type: 'array',
        items: zodTypeToOpenApiSchema(zodSchema._def.type),
      };

    case 'ZodOptional':
      return zodTypeToOpenApiSchema(zodSchema._def.innerType);

    case 'ZodDefault':
      const defaultSchema = zodTypeToOpenApiSchema(zodSchema._def.innerType);
      defaultSchema.default = zodSchema._def.defaultValue();
      return defaultSchema;

    default:
      console.log(`❓ Unknown zodType: ${zodType}`);
      return { type: 'object' };
  }
};

// Function để đọc và parse schema files
const parseSchemaFile = (schemaPath: string): Record<string, any> => {
  try {
    // Clear require cache to ensure fresh load
    const modulePath = schemaPath.replace(/\.ts$/, '');
    delete require.cache[require.resolve(modulePath)];

    const schemaModule = require(modulePath);
    const schemas: Record<string, any> = {};

    // Look for exported schemas that end with 'Schema'
    Object.keys(schemaModule).forEach((exportName) => {
      if (exportName.endsWith('Schema') && schemaModule[exportName]._def) {
        try {
          const zodSchema = schemaModule[exportName];
          const openApiSchema = zodTypeToOpenApiSchema(zodSchema);
          schemas[exportName] = openApiSchema;
          console.log(`✅ Parsed schema: ${exportName}`);
        } catch (err) {
          console.warn(`❌ Failed to parse schema ${exportName}:`, err);
        }
      }
    });

    return schemas;
  } catch (error) {
    console.warn(`❌ Could not load schema module ${schemaPath}:`, error);
    return {};
  }
};

// Tool để tự động generate OpenAPI paths từ controllers
class ControllerToOpenApiConverter {
  private schemas: Record<string, any> = {};

  // Load all schemas from schema validation files
  loadSchemas() {
    const schemasDir = path.join(__dirname, '../schemValidations');
    try {
      const schemaFiles = fs.readdirSync(schemasDir);
      schemaFiles.forEach((file) => {
        if (file.endsWith('.schema.ts')) {
          const schemaPath = path.join(schemasDir, file);
          const schemas = parseSchemaFile(schemaPath);
          Object.assign(this.schemas, schemas);
        }
      });
      console.log(`📋 Loaded ${Object.keys(this.schemas).length} schemas`);
    } catch (error) {
      console.warn('Could not load schemas:', error);
    }
  }

  // Get schema by resource name and action
  getSchemaByAction(
    resourceName: string,
    action: 'Create' | 'Update' | 'Query'
  ): any {
    const schemaName = `${action}${resourceName}InputSchema`;
    const schema = this.schemas[schemaName];
    console.log(
      `🔍 Looking for schema: ${schemaName} - Found: ${schema ? 'Yes' : 'No'}`
    );
    if (schema) {
      console.log(
        `📝 Schema for ${schemaName}:`,
        JSON.stringify(schema, null, 2)
      );
    }
    return schema || null;
  }

  // Scan controllers directory và generate paths
  scanControllers(controllersDir: string): any {
    // Load schemas first
    this.loadSchemas();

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
    return {
      summary: `List ${resourceName.toLowerCase()}s`,
      description: `Get list of ${resourceName.toLowerCase()}s with pagination`,
      tags: [resourceName + 's'],
      parameters: [
        {
          name: 'limit',
          in: 'query',
          schema: { type: 'string' },
          description: 'Number of items to return',
        },
        {
          name: 'cursor',
          in: 'query',
          schema: { type: 'string' },
          description: 'Pagination cursor',
        },
      ],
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
                    items: {
                      $ref: `#/components/schemas/${resourceName}`,
                    },
                  },
                  nextCursor: { type: 'string', nullable: true },
                  prevCursor: { type: 'string', nullable: true },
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
      summary: `Get ${resourceName.toLowerCase()}`,
      description: `Get a specific ${resourceName.toLowerCase()} by ID`,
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
          description: `${resourceName} found`,
          content: {
            'application/json': {
              schema: {
                $ref: `#/components/schemas/${resourceName}`,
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
                  success: { type: 'boolean', example: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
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
        description: 'Auto-generated API documentation for AI Chatbot Server',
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

// Usage
const generateAutoDocument = () => {
  const converter = new ControllerToOpenApiConverter();
  const document = converter.generateFullDocument();

  console.log('🚀 Generated paths for controllers:');
  console.log(Object.keys(document.paths));

  return document;
};

export { ControllerToOpenApiConverter, generateAutoDocument };
