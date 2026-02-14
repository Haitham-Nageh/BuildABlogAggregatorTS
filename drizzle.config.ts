import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./src/drizzle",
  dialect: "postgresql",   
  dbCredentials: {
    database: "gator",       
    user: "postgres",
    password: "postgres",  
    host: "localhost",
    port: 5432,
  },
  schemaName: "public"    
});
