import 'dotenv/config'; // This must be at the very top
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: './prisma/schema.prisma',
  datasource: {
    // Use process.env with a fallback string to prevent the error
    url: process.env.DATABASE_URL || 'mysql://root:@localhost:3306/disaster',
  },
});
