import express, { Request, Response } from 'express';
import cors from 'cors';
import pg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

interface HeliusTx {
  signature: string;
  timestamp?: number;
  type?: string;
  fee?: number;
  transactionError?: unknown;
  nativeTransfers?: Array<{ amount?: number; fromUserAccount?: string; toUserAccount?: string }>;
}

interface SerpResult {
  title: string;
  link: string;
  snippet: string;
  favicon?: string;
  displayed_link?: string;
}

interface DbUser {
  id: number;
  session_id: string;
  default_chain: string;
  auto_stop: boolean;
  fee_sponsorship: boolean;
  budget_alerts: boolean;
  tx_notifications: boolean;
  email_notifications: boolean;
}

const __filename = typeof __dirname !== 'undefined' ? path.join(__dirname, 'index.cjs') : fileURLToPath(import.meta.url);
const __dirnameSafe = typeof __dirname !== 'undefined' ? __dirname : path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

if (!process.env.SESSION_SECRET) {
  const generated = crypto.randomBytes(32).toString('hex');
  process.env.SESSION_SECRET = generated;
  console.warn('[GateForge] WARNING: SESSION_SECRET not set. Generated ephemeral key. Set SESSION_SECRET env var for production use.');
}
const ENCRYPTION_KEY: string = process.env.SESSION_SECRET;

function encrypt(text: string): string {
  const key = crypto.scryptSync(ENCRYPTION_KEY, 'gateforge-salt', 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

function decrypt(encrypted: string): string {
  const key = crypto.scryptSync(ENCRYPTION_KEY, 'gateforge-salt', 32);
  const [ivHex, encryptedHex] = encrypted.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

async function initDb() {
  const oldWallets = await pool.query(`
    SELECT column_name FROM information_schema.columns
    WHERE table_name = 'wallets' AND column_name = 'public_key'
  `);
  if (oldWallets.rows.length > 0) {
    await pool.query('DROP TABLE IF EXISTS wallets CASCADE');
  }
  await pool.query('DROP TABLE IF EXISTS stealth_sessions CASCADE');

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      session_id VARCHAR(64) UNIQUE NOT NULL,
      default_chain VARCHAR(16) NOT NULL DEFAULT 'tempo',
      auto_stop BOOLEAN NOT NULL DEFAULT true,
      fee_sponsorship BOOLEAN NOT NULL DEFAULT true,
      budget_alerts BOOLEAN NOT NULL DEFAULT true,
      tx_notifications BOOLEAN NOT NULL DEFAULT true,
      email_notifications BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS wallets (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chain VARCHAR(16) NOT NULL,
      address VARCHAR(128) NOT NULL,
      encrypted_private_key TEXT,
      label VARCHAR(64),
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS agents (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(128) NOT NULL,
      description TEXT,
      chain VARCHAR(16) NOT NULL DEFAULT 'tempo',
      wallet_address VARCHAR(128),
      status VARCHAR(16) NOT NULL DEFAULT 'active',
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS budgets (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      agent_id INTEGER UNIQUE REFERENCES agents(id) ON DELETE SET NULL,
      name VARCHAR(128) NOT NULL,
      amount DECIMAL(20,6) NOT NULL DEFAULT 0,
      chain VARCHAR(16) NOT NULL DEFAULT 'tempo',
      auto_stop BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      agent_id INTEGER REFERENCES agents(id) ON DELETE SET NULL,
      chain VARCHAR(16) NOT NULL,
      amount DECIMAL(20,6) NOT NULL DEFAULT 0,
      tx_hash VARCHAR(128),
      status VARCHAR(16) NOT NULL DEFAULT 'completed',
      memo TEXT,
      from_address VARCHAR(128),
      to_address VARCHAR(128),
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  try {
    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS budgets_agent_id_unique ON budgets (agent_id) WHERE agent_id IS NOT NULL
    `);
  } catch (_e) {}
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getOrCreateUser(sessionId: string) {
  if (!UUID_REGEX.test(sessionId)) return null;
  let result = await pool.query('SELECT * FROM users WHERE session_id = $1', [sessionId]);
  if (result.rows.length === 0) {
    result = await pool.query(
      'INSERT INTO users (session_id) VALUES ($1) ON CONFLICT (session_id) DO UPDATE SET session_id = EXCLUDED.session_id RETURNING *',
      [sessionId]
    );
  }
  return result.rows[0];
}

function getSessionId(req: express.Request): string | null {
  const sessionId = req.headers['x-session-id'] as string;
  if (!sessionId || !UUID_REGEX.test(sessionId)) return null;
  return sessionId;
}

app.get('/api/me', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    res.json({ user: { id: user.id, default_chain: user.default_chain, auto_stop: user.auto_stop, fee_sponsorship: user.fee_sponsorship, budget_alerts: user.budget_alerts, tx_notifications: user.tx_notifications, email_notifications: user.email_notifications, created_at: user.created_at } });
  } catch (err: unknown) {
    console.error('Error getting user:', err);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

app.patch('/api/settings', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { default_chain, auto_stop, fee_sponsorship, budget_alerts, tx_notifications, email_notifications } = req.body;
    const updates: string[] = [];
    const values: (string | number | boolean | null)[] = [];
    let idx = 1;
    if (default_chain !== undefined) { updates.push(`default_chain = $${idx++}`); values.push(default_chain); }
    if (auto_stop !== undefined) { updates.push(`auto_stop = $${idx++}`); values.push(auto_stop); }
    if (fee_sponsorship !== undefined) { updates.push(`fee_sponsorship = $${idx++}`); values.push(fee_sponsorship); }
    if (budget_alerts !== undefined) { updates.push(`budget_alerts = $${idx++}`); values.push(budget_alerts); }
    if (tx_notifications !== undefined) { updates.push(`tx_notifications = $${idx++}`); values.push(tx_notifications); }
    if (email_notifications !== undefined) { updates.push(`email_notifications = $${idx++}`); values.push(email_notifications); }
    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });
    values.push(user.id);
    const result = await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    const u = result.rows[0];
    res.json({ user: { id: u.id, default_chain: u.default_chain, auto_stop: u.auto_stop, fee_sponsorship: u.fee_sponsorship, budget_alerts: u.budget_alerts, tx_notifications: u.tx_notifications, email_notifications: u.email_notifications } });
  } catch (err: unknown) {
    console.error('Error updating settings:', err);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

app.post('/api/wallets', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { chain, label } = req.body;
    if (!chain || !['solana', 'tempo'].includes(chain)) {
      return res.status(400).json({ error: 'Valid chain required (solana or tempo)' });
    }

    if (chain === 'solana') {
      const { Keypair } = await import('@solana/web3.js');
      const bs58Module = await import('bs58');
      const bs58 = bs58Module.default || bs58Module;
      const keypair = Keypair.generate();
      const publicKey = keypair.publicKey.toBase58();
      const privateKey = bs58.encode(keypair.secretKey);
      const encryptedKey = encrypt(privateKey);

      const result = await pool.query(
        'INSERT INTO wallets (user_id, chain, address, encrypted_private_key, label) VALUES ($1, $2, $3, $4, $5) RETURNING id, chain, address, label, created_at',
        [user.id, chain, publicKey, encryptedKey, label || 'Solana Wallet']
      );
      res.json({ wallet: result.rows[0], privateKey });
    } else {
      const { secp256k1 } = await import('ethereum-cryptography/secp256k1');
      const { keccak256 } = await import('ethereum-cryptography/keccak');

      const privateKeyBuf = secp256k1.utils.randomPrivateKey();
      const privateKeyHex = '0x' + Buffer.from(privateKeyBuf).toString('hex');
      const uncompressedPub = secp256k1.getPublicKey(privateKeyBuf, false);
      const pubNoPrefix = uncompressedPub.subarray(1);
      const hash = keccak256(pubNoPrefix);
      const address = '0x' + Buffer.from(hash.subarray(hash.length - 20)).toString('hex');

      const encryptedKey = encrypt(privateKeyHex);
      const result = await pool.query(
        'INSERT INTO wallets (user_id, chain, address, encrypted_private_key, label) VALUES ($1, $2, $3, $4, $5) RETURNING id, chain, address, label, created_at',
        [user.id, chain, address, encryptedKey, label || 'Tempo Wallet']
      );
      res.json({ wallet: result.rows[0], privateKey: privateKeyHex });
    }
  } catch (err: unknown) {
    console.error('Error creating wallet:', err);
    res.status(500).json({ error: 'Failed to create wallet' });
  }
});

app.get('/api/wallets', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const result = await pool.query(
      'SELECT id, chain, address, label, created_at FROM wallets WHERE user_id = $1 ORDER BY created_at DESC',
      [user.id]
    );
    res.json({ wallets: result.rows });
  } catch (err: unknown) {
    console.error('Error fetching wallets:', err);
    res.status(500).json({ error: 'Failed to fetch wallets' });
  }
});

app.delete('/api/wallets/:id', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    await pool.query('DELETE FROM wallets WHERE id = $1 AND user_id = $2', [req.params.id, user.id]);
    res.json({ success: true });
  } catch (err: unknown) {
    console.error('Error deleting wallet:', err);
    res.status(500).json({ error: 'Failed to delete wallet' });
  }
});

app.post('/api/agents', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { name, description, chain, wallet_address } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'Agent name is required' });
    const result = await pool.query(
      'INSERT INTO agents (user_id, name, description, chain, wallet_address) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [user.id, name.trim(), description || null, chain || 'tempo', wallet_address || null]
    );
    res.json({ agent: result.rows[0] });
  } catch (err: unknown) {
    console.error('Error creating agent:', err);
    res.status(500).json({ error: 'Failed to create agent' });
  }
});

app.get('/api/agents', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const result = await pool.query(`
      SELECT a.*,
        COALESCE(b.name, '') as budget_name,
        COALESCE(b.amount, 0) as budget_amount,
        COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.agent_id = a.id AND t.user_id = $1), 0) as total_spent
      FROM agents a
      LEFT JOIN budgets b ON b.agent_id = a.id
      WHERE a.user_id = $1
      ORDER BY a.created_at DESC
    `, [user.id]);
    res.json({ agents: result.rows });
  } catch (err: unknown) {
    console.error('Error fetching agents:', err);
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
});

app.patch('/api/agents/:id', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { name, description, chain, wallet_address, status } = req.body;
    const updates: string[] = [];
    const values: (string | number | boolean | null)[] = [];
    let idx = 1;
    if (name !== undefined) { updates.push(`name = $${idx++}`); values.push(name); }
    if (description !== undefined) { updates.push(`description = $${idx++}`); values.push(description); }
    if (chain !== undefined) { updates.push(`chain = $${idx++}`); values.push(chain); }
    if (wallet_address !== undefined) { updates.push(`wallet_address = $${idx++}`); values.push(wallet_address); }
    if (status !== undefined) { updates.push(`status = $${idx++}`); values.push(status); }
    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });
    values.push(req.params.id, user.id);
    const result = await pool.query(
      `UPDATE agents SET ${updates.join(', ')} WHERE id = $${idx++} AND user_id = $${idx} RETURNING *`,
      values
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Agent not found' });
    res.json({ agent: result.rows[0] });
  } catch (err: unknown) {
    console.error('Error updating agent:', err);
    res.status(500).json({ error: 'Failed to update agent' });
  }
});

app.delete('/api/agents/:id', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    await pool.query('DELETE FROM agents WHERE id = $1 AND user_id = $2', [req.params.id, user.id]);
    res.json({ success: true });
  } catch (err: unknown) {
    console.error('Error deleting agent:', err);
    res.status(500).json({ error: 'Failed to delete agent' });
  }
});

app.post('/api/budgets', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { name, amount, chain, agent_id, auto_stop } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'Budget name is required' });
    if (!amount || parseFloat(amount) <= 0) return res.status(400).json({ error: 'Valid amount is required' });
    if (agent_id) {
      const agentCheck = await pool.query('SELECT id FROM agents WHERE id = $1 AND user_id = $2', [agent_id, user.id]);
      if (agentCheck.rows.length === 0) return res.status(400).json({ error: 'Agent not found' });
    }
    const result = await pool.query(
      'INSERT INTO budgets (user_id, agent_id, name, amount, chain, auto_stop) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [user.id, agent_id || null, name.trim(), parseFloat(amount), chain || 'tempo', auto_stop !== false]
    );
    res.json({ budget: result.rows[0] });
  } catch (err: unknown) {
    console.error('Error creating budget:', err);
    res.status(500).json({ error: 'Failed to create budget' });
  }
});

app.get('/api/budgets', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const result = await pool.query(`
      SELECT b.*,
        COALESCE(a.name, '') as agent_name,
        COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.agent_id = b.agent_id AND t.user_id = $1), 0) as spent
      FROM budgets b
      LEFT JOIN agents a ON a.id = b.agent_id
      WHERE b.user_id = $1
      ORDER BY b.created_at DESC
    `, [user.id]);
    res.json({ budgets: result.rows });
  } catch (err: unknown) {
    console.error('Error fetching budgets:', err);
    res.status(500).json({ error: 'Failed to fetch budgets' });
  }
});

app.patch('/api/budgets/:id', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { name, amount, chain, agent_id, auto_stop } = req.body;
    const updates: string[] = [];
    const values: (string | number | boolean | null)[] = [];
    let idx = 1;
    if (name !== undefined) { updates.push(`name = $${idx++}`); values.push(name); }
    if (amount !== undefined) { updates.push(`amount = $${idx++}`); values.push(parseFloat(amount)); }
    if (chain !== undefined) { updates.push(`chain = $${idx++}`); values.push(chain); }
    if (agent_id !== undefined) {
      if (agent_id) {
        const agentCheck = await pool.query('SELECT id FROM agents WHERE id = $1 AND user_id = $2', [agent_id, user.id]);
        if (agentCheck.rows.length === 0) return res.status(400).json({ error: 'Agent not found' });
      }
      updates.push(`agent_id = $${idx++}`); values.push(agent_id || null);
    }
    if (auto_stop !== undefined) { updates.push(`auto_stop = $${idx++}`); values.push(auto_stop); }
    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });
    values.push(req.params.id, user.id);
    const result = await pool.query(
      `UPDATE budgets SET ${updates.join(', ')} WHERE id = $${idx++} AND user_id = $${idx} RETURNING *`,
      values
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Budget not found' });
    res.json({ budget: result.rows[0] });
  } catch (err: unknown) {
    console.error('Error updating budget:', err);
    res.status(500).json({ error: 'Failed to update budget' });
  }
});

app.delete('/api/budgets/:id', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    await pool.query('DELETE FROM budgets WHERE id = $1 AND user_id = $2', [req.params.id, user.id]);
    res.json({ success: true });
  } catch (err: unknown) {
    console.error('Error deleting budget:', err);
    res.status(500).json({ error: 'Failed to delete budget' });
  }
});

app.get('/api/transactions', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { chain, status, agent_id, from_date, to_date, search, limit: limitParam } = req.query;
    let query = `
      SELECT t.*, COALESCE(a.name, 'Unknown') as agent_name
      FROM transactions t
      LEFT JOIN agents a ON a.id = t.agent_id AND a.user_id = $1
      WHERE t.user_id = $1
    `;
    const values: (string | number | boolean | null)[] = [user.id];
    let idx = 2;
    if (chain && chain !== 'all') { query += ` AND t.chain = $${idx++}`; values.push(chain); }
    if (status && status !== 'all') { query += ` AND t.status = $${idx++}`; values.push(status); }
    if (agent_id && agent_id !== 'all') { query += ` AND t.agent_id = $${idx++}`; values.push(agent_id); }
    if (from_date) { query += ` AND t.created_at >= $${idx++}`; values.push(from_date); }
    if (to_date) { query += ` AND t.created_at <= $${idx++}`; values.push(to_date + ' 23:59:59'); }
    if (search && typeof search === 'string' && search.trim()) {
      query += ` AND (t.tx_hash ILIKE $${idx} OR t.memo ILIKE $${idx} OR CAST(t.amount AS TEXT) ILIKE $${idx} OR a.name ILIKE $${idx})`;
      values.push(`%${search.trim()}%`);
      idx++;
    }
    query += ' ORDER BY t.created_at DESC';
    const limit = parseInt(limitParam as string) || 50;
    query += ` LIMIT $${idx++}`;
    values.push(limit);

    const result = await pool.query(query, values);
    res.json({ transactions: result.rows });
  } catch (err: unknown) {
    console.error('Error fetching transactions:', err);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

app.post('/api/transactions', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    const { agent_id, chain, amount, tx_hash, status, memo, from_address, to_address } = req.body;
    if (!chain) return res.status(400).json({ error: 'Chain is required' });
    if (!amount) return res.status(400).json({ error: 'Amount is required' });
    if (agent_id) {
      const agentCheck = await pool.query('SELECT id FROM agents WHERE id = $1 AND user_id = $2', [agent_id, user.id]);
      if (agentCheck.rows.length === 0) return res.status(400).json({ error: 'Agent not found' });
    }
    const result = await pool.query(
      'INSERT INTO transactions (user_id, agent_id, chain, amount, tx_hash, status, memo, from_address, to_address) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [user.id, agent_id || null, chain, parseFloat(amount), tx_hash || null, status || 'completed', memo || null, from_address || null, to_address || null]
    );
    res.json({ transaction: result.rows[0] });
  } catch (err: unknown) {
    console.error('Error creating transaction:', err);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

app.get('/api/dashboard', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });

    const [agentsResult, budgetsResult, spentResult, txCountResult, recentTxResult] = await Promise.all([
      pool.query('SELECT COUNT(*) as count FROM agents WHERE user_id = $1', [user.id]),
      pool.query('SELECT COUNT(*) as count FROM budgets WHERE user_id = $1', [user.id]),
      pool.query('SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE user_id = $1', [user.id]),
      pool.query('SELECT COUNT(*) as count FROM transactions WHERE user_id = $1', [user.id]),
      pool.query(`
        SELECT t.*, COALESCE(a.name, 'Unknown') as agent_name
        FROM transactions t
        LEFT JOIN agents a ON a.id = t.agent_id AND a.user_id = $1
        WHERE t.user_id = $1
        ORDER BY t.created_at DESC LIMIT 5
      `, [user.id]),
    ]);

    res.json({
      stats: {
        total_agents: parseInt(agentsResult.rows[0].count),
        active_budgets: parseInt(budgetsResult.rows[0].count),
        total_spent: parseFloat(spentResult.rows[0].total),
        total_transactions: parseInt(txCountResult.rows[0].count),
      },
      recent_transactions: recentTxResult.rows,
    });
  } catch (err: unknown) {
    console.error('Error fetching dashboard:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

app.get('/api/network-status', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  const results: Record<string, boolean> = {};
  try {
    const tempoResp = await fetch('https://rpc.tempo.xyz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'eth_blockNumber', params: [], id: 1 }),
      signal: AbortSignal.timeout(5000),
    });
    results.tempo = tempoResp.ok;
  } catch {
    results.tempo = false;
  }
  try {
    const solanaResp = await fetch('https://api.mainnet-beta.solana.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getHealth' }),
      signal: AbortSignal.timeout(5000),
    });
    results.solana = solanaResp.ok;
  } catch {
    results.solana = false;
  }
  res.json({ status: results });
});

app.get('/api/solana/balance/:address', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  const { address } = req.params;
  const heliusKey = process.env.HELIUS_API_KEY;
  try {
    const rpcUrl = heliusKey ? `https://mainnet.helius-rpc.com/?api-key=${heliusKey}` : 'https://api.mainnet-beta.solana.com';
    const resp = await fetch(rpcUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getBalance', params: [address] }),
      signal: AbortSignal.timeout(10000),
    });
    const data = await resp.json();
    const lamports = data.result?.value || 0;
    res.json({ balance: lamports / 1e9, lamports });
  } catch (err: unknown) {
    console.error('Error fetching Solana balance:', err);
    res.status(500).json({ error: 'Failed to fetch balance' });
  }
});

app.get('/api/solana/transactions/:address', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  const { address } = req.params;
  const heliusKey = process.env.HELIUS_API_KEY;
  if (!heliusKey) return res.status(500).json({ error: 'Helius API not configured' });
  try {
    const resp = await fetch(`https://api.helius.xyz/v0/addresses/${address}/transactions?api-key=${heliusKey}&limit=20`, {
      signal: AbortSignal.timeout(15000),
    });
    if (!resp.ok) throw new Error(`Helius API returned ${resp.status}`);
    const data = await resp.json();
    const transactions = (data as HeliusTx[]).map((tx) => ({
      signature: tx.signature,
      timestamp: tx.timestamp ? new Date(tx.timestamp * 1000).toISOString() : null,
      type: tx.type || 'UNKNOWN',
      fee: tx.fee || 0,
      amount: tx.nativeTransfers?.[0]?.amount ? tx.nativeTransfers[0].amount / 1e9 : 0,
      from: tx.nativeTransfers?.[0]?.fromUserAccount || null,
      to: tx.nativeTransfers?.[0]?.toUserAccount || null,
      status: tx.transactionError ? 'failed' : 'completed',
    }));
    res.json({ transactions });
  } catch (err: unknown) {
    console.error('Error fetching Solana transactions:', err);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

app.get('/api/tempo/balance/:address', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  const { address } = req.params;
  try {
    const resp = await fetch('https://rpc.tempo.xyz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0', id: 1, method: 'eth_getBalance', params: [address, 'latest']
      }),
      signal: AbortSignal.timeout(10000),
    });
    const data = await resp.json();
    const balanceHex = data.result || '0x0';
    res.json({ balance: balanceHex, chain: 'tempo' });
  } catch (err: unknown) {
    console.error('Error fetching Tempo balance:', err);
    res.status(500).json({ error: 'Failed to fetch Tempo balance' });
  }
});

app.delete('/api/user/data', async (req, res) => {
  const sessionId = getSessionId(req);
  if (!sessionId) return res.status(401).json({ error: 'Valid session ID required' });
  try {
    const user = await getOrCreateUser(sessionId);
    if (!user) return res.status(400).json({ error: 'Invalid session' });
    await pool.query('DELETE FROM transactions WHERE user_id = $1', [user.id]);
    await pool.query('DELETE FROM budgets WHERE user_id = $1', [user.id]);
    await pool.query('DELETE FROM agents WHERE user_id = $1', [user.id]);
    await pool.query('DELETE FROM wallets WHERE user_id = $1', [user.id]);
    await pool.query('UPDATE users SET default_chain = $1, auto_stop = $2, fee_sponsorship = $3, budget_alerts = $4, tx_notifications = $5, email_notifications = $6 WHERE id = $7',
      ['tempo', true, true, true, true, false, user.id]);
    res.json({ success: true });
  } catch (err: unknown) {
    console.error('Error clearing data:', err);
    res.status(500).json({ error: 'Failed to clear data' });
  }
});

app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  if (!q || typeof q !== 'string' || q.trim().length === 0) {
    return res.status(400).json({ error: 'Search query is required' });
  }
  const apiKey = process.env.SERP_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Search service not configured' });
  }
  try {
    const params = new URLSearchParams({ api_key: apiKey, q: q.trim(), engine: 'google', num: '8' });
    const response = await fetch(`https://serpapi.com/search.json?${params}`);
    if (!response.ok) throw new Error(`Search API returned ${response.status}`);
    const data = await response.json();
    const results = ((data.organic_results || []) as SerpResult[]).map((r) => ({
      title: r.title, link: r.link, snippet: r.snippet, favicon: r.favicon, displayed_link: r.displayed_link,
    }));
    res.json({ results });
  } catch (err: unknown) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Search failed' });
  }
});

async function startServer() {
  await initDb();

  const PORT = 5000;

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirnameSafe);
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Production server running on port ${PORT}`);
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Dev server running on port ${PORT}`);
    });
  }
}

startServer().catch(console.error);
