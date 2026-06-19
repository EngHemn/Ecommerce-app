import { openDatabaseAsync, type SQLiteDatabase } from "expo-sqlite";
const DATABASE_NAME = "techhiem.db";
let dbPromise: Promise<SQLiteDatabase> | null = null;
async function migrate(db: SQLiteDatabase): Promise<void> {
    await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS addresses (
      id TEXT PRIMARY KEY NOT NULL,
      label TEXT NOT NULL,
      full_name TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      neighborhood TEXT NOT NULL,
      street TEXT NOT NULL,
      building TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0
    );
  `);
}
export async function getDatabase(): Promise<SQLiteDatabase> {
    if (!dbPromise) {
        dbPromise = openDatabaseAsync(DATABASE_NAME).then(async (db) => {
            await migrate(db);
            return db;
        });
    }
    return dbPromise;
}
