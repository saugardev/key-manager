import sqlite3 from 'sqlite3';
import { promisify } from 'util';

export class Database {
  private db: sqlite3.Database;

  constructor(dbPath: string = './keys.db') {
    this.db = new sqlite3.Database(dbPath);
    this.init();
  }

  private init(): void {
    const createTable = `
      CREATE TABLE IF NOT EXISTS keys (
        id TEXT PRIMARY KEY,
        key TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    this.db.run(createTable, (err) => {
      if (err) {
        console.error('Error creating table:', err);
      }
    });
  }

  async writeKey(id: string, key: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const stmt = this.db.prepare('INSERT OR REPLACE INTO keys (id, key) VALUES (?, ?)');
      stmt.run([id, key], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
      stmt.finalize();
    });
  }

  async readKey(id: string): Promise<string | null> {
    return new Promise((resolve, reject) => {
      this.db.get('SELECT key FROM keys WHERE id = ?', [id], (err, row: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(row ? row.key : null);
        }
      });
    });
  }

  close(): void {
    this.db.close();
  }
}
