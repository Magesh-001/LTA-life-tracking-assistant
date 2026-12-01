import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { MongoClient, ServerApiVersion } from 'mongodb';

const app = express();
const port = Number(process.env.PORT) || 4000;
const dbName = process.env.MONGODB_DB_NAME || 'lta_life_tracker';
const uri = process.env.MONGODB_URI || '';

app.use(cors());
app.use(express.json({ limit: '5mb' }));

let client = null;
let connectPromise = null;

function hasValidUri() {
  return Boolean(uri && !uri.includes('<db_password>'));
}

/**
 * Lazily initializes and reuses a single MongoClient across all requests.
 */
async function getDatabase() {
  if (!hasValidUri()) {
    throw new Error(
      'MONGODB_URI is not configured yet. Replace <db_password> in your .env file with your MongoDB Atlas password.'
    );
  }

  if (!client) {
    client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
      // Conservative pool & timeouts suited for a single Node/Express API instance
      maxPoolSize: 20, // Handles concurrent app sync requests without over-allocating Atlas M0 connections
      minPoolSize: 1, // Keeps one warm connection ready for interactive saves
      maxIdleTimeMS: 5 * 60 * 1000, // Prune idle connections after 5 minutes
      connectTimeoutMS: 10000, // Fail fast if Atlas network/IP access is blocked
      socketTimeoutMS: 30000, // Prevent hung read/write sockets
      serverSelectionTimeoutMS: 5000, // Quick error reporting if Cluster0 is unreachable
    });
  }

  if (!connectPromise) {
    connectPromise = client.connect().catch((err) => {
      connectPromise = null;
      throw err;
    });
  }

  await connectPromise;
  return client.db(dbName);
}

app.get('/api/health', async (_req, res) => {
  if (!hasValidUri()) {
    return res.status(200).json({
      ok: false,
      connected: false,
      configured: false,
      database: dbName,
      message: 'Replace <db_password> in .env with your MongoDB Atlas password.',
    });
  }

  try {
    const db = await getDatabase();
    await db.command({ ping: 1 });
    return res.json({
      ok: true,
      connected: true,
      configured: true,
      database: dbName,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      connected: false,
      configured: true,
      database: dbName,
      message: err instanceof Error ? err.message : 'Failed to connect to MongoDB',
    });
  }
});

app.get('/api/state', async (req, res) => {
  const userKey = typeof req.query.userKey === 'string' ? req.query.userKey.trim() : '';
  if (!userKey) {
    return res.status(400).json({ ok: false, message: 'userKey query parameter is required.' });
  }

  try {
    const db = await getDatabase();
    const doc = await db.collection('app_states').findOne(
      { userKey },
      { projection: { _id: 0, userKey: 1, state: 1, updatedAt: 1 } }
    );

    if (!doc) {
      return res.json({ ok: true, found: false, state: null });
    }

    return res.json({
      ok: true,
      found: true,
      state: doc.state,
      updatedAt: doc.updatedAt,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err instanceof Error ? err.message : 'Failed to load state from MongoDB',
    });
  }
});

app.put('/api/state', async (req, res) => {
  const { userKey, state } = req.body || {};
  if (!userKey || typeof userKey !== 'string' || !state || typeof state !== 'object') {
    return res.status(400).json({
      ok: false,
      message: 'Request body must include userKey (string) and state (object).',
    });
  }

  try {
    const db = await getDatabase();
    const updatedAt = new Date().toISOString();
    await db.collection('app_states').updateOne(
      { userKey: userKey.trim() },
      {
        $set: {
          userKey: userKey.trim(),
          state,
          updatedAt,
        },
      },
      { upsert: true }
    );

    return res.json({ ok: true, updatedAt });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: err instanceof Error ? err.message : 'Failed to save state to MongoDB',
    });
  }
});

const server = app.listen(port, () => {
  console.log(`LTA MongoDB API server listening on http://localhost:${port}`);
});

async function shutdown() {
  server.close();
  if (client) {
    await client.close();
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
