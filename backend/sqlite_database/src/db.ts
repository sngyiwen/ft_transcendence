import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database<sqlite3.Database, sqlite3.Statement> | null = null;

// Open or return existing DB connection
export async function openDb() {
	if (!db) {
		db = await open({
			filename: './db.sqlite',
			driver: sqlite3.Database
		});
	}
	return db;
}

// Initialize DB: create tables
export async function initDb() {
	const dbConn = await openDb();

	// Create users table
	await dbConn.exec(
		`CREATE TABLE IF NOT EXISTS users (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			username TEXT NOT NULL UNIQUE,
			totalGamesPlayed INTEGER NOT NULL DEFAULT 0,
			createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
			modifiedAt DATETIME DEFAULT CURRENT_TIMESTAMP
		)`
	);
	console.log('Database initialized.');
}

// Get the singleton DB connection
export function getDB() {
	if (!db) {
		throw new Error("Database not initialized. Call initDb() first.");
	}
	return db;
}