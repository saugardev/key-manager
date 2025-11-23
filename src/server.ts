import express from 'express';
import cors from 'cors';
import { Database } from './database';

const app = express();
const port = process.env.PORT || 3000;
const db = new Database();

app.use(cors());
app.use(express.json());

// POST /write - Store a key with an ID
app.post('/write', async (req, res) => {
  try {
    const { id, key } = req.body;
    
    if (!id || !key) {
      return res.status(400).json({ 
        error: 'Both id and key parameters are required' 
      });
    }

    if (typeof id !== 'string' || typeof key !== 'string') {
      return res.status(400).json({ 
        error: 'Both id and key must be strings' 
      });
    }

    await db.writeKey(id, key);
    res.json({ success: true, message: 'Key stored successfully' });
  } catch (error) {
    console.error('Error writing key:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /read - Retrieve a key by ID
app.get('/read', async (req, res) => {
  try {
    const { id } = req.query;
    
    if (!id) {
      return res.status(400).json({ 
        error: 'id parameter is required' 
      });
    }

    if (typeof id !== 'string') {
      return res.status(400).json({ 
        error: 'id must be a string' 
      });
    }

    const key = await db.readKey(id);
    
    if (key === null) {
      return res.status(404).json({ 
        error: 'Key not found' 
      });
    }

    res.json({ id, key });
  } catch (error) {
    console.error('Error reading key:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down gracefully...');
  db.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Shutting down gracefully...');
  db.close();
  process.exit(0);
});

app.listen(port, () => {
  console.log(`Key manager API running on port ${port}`);
  console.log(`Health check: http://localhost:${port}/health`);
});
