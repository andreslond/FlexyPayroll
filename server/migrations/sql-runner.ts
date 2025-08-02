#!/usr/bin/env tsx

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { sql } from "drizzle-orm";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required");
}

// Handle different DATABASE_URL formats
let dbUrl = connectionString;
if (connectionString.startsWith('postgres://')) {
  dbUrl = connectionString.replace('postgres://', 'postgresql://');
}

const client = neon(dbUrl);
const db = drizzle(client);

async function runSqlFile(filename: string) {
  try {
    const sqlPath = join(__dirname, 'sql', filename);
    const sqlContent = readFileSync(sqlPath, 'utf-8');
    
    console.log(`Ejecutando archivo SQL: ${filename}`);
    
    // Dividir por comandos y ejecutar uno por uno
    const commands = sqlContent
      .split(';')
      .map(cmd => cmd.trim())
      .filter(cmd => cmd.length > 0 && !cmd.startsWith('--'));
    
    for (const command of commands) {
      if (command.trim()) {
        await db.execute(sql.raw(command));
      }
    }
    
    console.log(`✓ Archivo ${filename} ejecutado exitosamente`);
  } catch (error) {
    console.error(`✗ Error ejecutando ${filename}:`, error);
    throw error;
  }
}

// Obtener nombre del archivo desde argumentos
const filename = process.argv[2];
if (!filename) {
  console.error('Uso: tsx sql-runner.ts <nombre-archivo.sql>');
  process.exit(1);
}

runSqlFile(filename)
  .then(() => {
    console.log('Migración completada');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error en migración:', error);
    process.exit(1);
  });