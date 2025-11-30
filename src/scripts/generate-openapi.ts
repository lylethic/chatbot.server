import { writeFileSync, mkdirSync } from 'fs';
import { generateAutoDocument } from '../utils/autoGenerateOpenApiSimple';
import path from 'path';

// Generate OpenAPI JSON file using auto-generation
const generateOpenApiSpec = () => {
  try {
    // Ensure the generated directory exists
    const generatedDir = path.join(__dirname, '../generated');
    mkdirSync(generatedDir, { recursive: true });

    console.log('🤖 Using auto-generation from controllers...');
    const document = generateAutoDocument();

    const outputPath = path.join(generatedDir, 'openapi.json');
    writeFileSync(outputPath, JSON.stringify(document, null, 2));

    console.log(
      '✅ OpenAPI specification generated successfully at:',
      outputPath
    );
    console.log(`📊 Generated ${Object.keys(document.paths).length} API paths`);
    console.log(
      '📖 Visit http://localhost:4000/swagger/index.html to view the documentation'
    );

    // Also write a summary
    const summaryPath = path.join(generatedDir, 'api-summary.txt');
    const summary = Object.keys(document.paths)
      .map((path) => {
        const methods = Object.keys(document.paths[path]);
        return `${path} (${methods.join(', ').toUpperCase()})`;
      })
      .join('\n');
    writeFileSync(summaryPath, summary);
    console.log('📄 API summary written to:', summaryPath);
  } catch (error) {
    console.error('❌ Error generating OpenAPI specification:', error);
    process.exit(1);
  }
};

// Run if this file is executed directly
if (require.main === module) {
  generateOpenApiSpec();
}

export { generateOpenApiSpec };
