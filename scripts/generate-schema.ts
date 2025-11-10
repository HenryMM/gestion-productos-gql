import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';

async function generate() {
  // Create the Nest application; GraphQLModule.forRoot's autoSchemaFile
  // writes the schema file when the GraphQL module is initialized.
  const app = await NestFactory.create(AppModule);
  // Ensure all modules are initialized
  await app.init();
  // Close immediately — schema will have been written to disk.
  await app.close();
  console.log('schema generation complete (src/schema.gql)');
}

generate().catch((err) => {
  console.error('Failed to generate schema:', err);
  process.exit(1);
});
