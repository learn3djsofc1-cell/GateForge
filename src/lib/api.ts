import { getSessionId } from './session';

const API_BASE = '/api';

function headers(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Session-Id': getSessionId(),
  };
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: { ...headers(), ...(options?.headers || {}) },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `Request failed with ${res.status}`);
  }
  return res.json();
}

export interface User {
  id: number;
  default_chain: 'tempo' | 'solana';
  auto_stop: boolean;
  fee_sponsorship: boolean;
  budget_alerts: boolean;
  tx_notifications: boolean;
  email_notifications: boolean;
  created_at: string;
}

export interface WalletData {
  id: number;
  chain: 'solana' | 'tempo';
  address: string;
  label: string;
  created_at: string;
}

export interface WalletCreateResponse {
  wallet: WalletData;
  privateKey?: string;
}

export interface Agent {
  id: number;
  name: string;
  description: string | null;
  chain: string;
  wallet_address: string | null;
  status: string;
  budget_name: string;
  budget_amount: number;
  total_spent: number;
  created_at: string;
}

export interface Budget {
  id: number;
  agent_id: number | null;
  name: string;
  amount: number;
  chain: string;
  auto_stop: boolean;
  agent_name: string;
  spent: number;
  created_at: string;
}

export interface Transaction {
  id: number;
  agent_id: number | null;
  chain: string;
  amount: number;
  tx_hash: string | null;
  status: string;
  memo: string | null;
  from_address: string | null;
  to_address: string | null;
  agent_name: string;
  created_at: string;
}

export interface DashboardStats {
  total_agents: number;
  active_budgets: number;
  total_spent: number;
  total_transactions: number;
}

export interface DashboardData {
  stats: DashboardStats;
  recent_transactions: Transaction[];
}

export interface NetworkStatus {
  tempo: boolean;
  solana: boolean;
}

export async function getMe(): Promise<User> {
  const data = await request<{ user: User }>(`${API_BASE}/me`);
  return data.user;
}

export async function updateSettings(settings: Partial<User>): Promise<User> {
  const data = await request<{ user: User }>(`${API_BASE}/settings`, {
    method: 'PATCH',
    body: JSON.stringify(settings),
  });
  return data.user;
}

export async function createWallet(chain: 'solana' | 'tempo', label?: string, address?: string): Promise<WalletCreateResponse> {
  return request<WalletCreateResponse>(`${API_BASE}/wallets`, {
    method: 'POST',
    body: JSON.stringify({ chain, label, address }),
  });
}

export async function getWallets(): Promise<WalletData[]> {
  const data = await request<{ wallets: WalletData[] }>(`${API_BASE}/wallets`);
  return data.wallets;
}

export async function deleteWallet(id: number): Promise<void> {
  await request(`${API_BASE}/wallets/${id}`, { method: 'DELETE' });
}

export async function createAgent(params: { name: string; description?: string; chain?: string; wallet_address?: string }): Promise<Agent> {
  const data = await request<{ agent: Agent }>(`${API_BASE}/agents`, {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return data.agent;
}

export async function getAgents(): Promise<Agent[]> {
  const data = await request<{ agents: Agent[] }>(`${API_BASE}/agents`);
  return data.agents;
}

export interface UpdateAgentPayload {
  name?: string;
  description?: string | null;
  chain?: string;
  wallet_address?: string | null;
  status?: string;
}

export async function updateAgent(id: number, params: UpdateAgentPayload): Promise<Agent> {
  const data = await request<{ agent: Agent }>(`${API_BASE}/agents/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(params),
  });
  return data.agent;
}

export async function deleteAgent(id: number): Promise<void> {
  await request(`${API_BASE}/agents/${id}`, { method: 'DELETE' });
}

export async function createBudget(params: { name: string; amount: number; chain?: string; agent_id?: number; auto_stop?: boolean }): Promise<Budget> {
  const data = await request<{ budget: Budget }>(`${API_BASE}/budgets`, {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return data.budget;
}

export async function getBudgets(): Promise<Budget[]> {
  const data = await request<{ budgets: Budget[] }>(`${API_BASE}/budgets`);
  return data.budgets;
}

export interface UpdateBudgetPayload {
  name?: string;
  amount?: number;
  chain?: string;
  agent_id?: number | null;
  auto_stop?: boolean;
}

export async function updateBudget(id: number, params: UpdateBudgetPayload): Promise<Budget> {
  const data = await request<{ budget: Budget }>(`${API_BASE}/budgets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(params),
  });
  return data.budget;
}

export async function deleteBudget(id: number): Promise<void> {
  await request(`${API_BASE}/budgets/${id}`, { method: 'DELETE' });
}

export async function getTransactions(filters?: {
  chain?: string;
  status?: string;
  agent_id?: string;
  from_date?: string;
  to_date?: string;
  search?: string;
  limit?: number;
}): Promise<Transaction[]> {
  const params = new URLSearchParams();
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== 'all') {
        params.set(key, String(value));
      }
    });
  }
  const qs = params.toString();
  const data = await request<{ transactions: Transaction[] }>(`${API_BASE}/transactions${qs ? `?${qs}` : ''}`);
  return data.transactions;
}

export async function createTransaction(params: {
  agent_id?: number;
  chain: string;
  amount: number;
  tx_hash?: string;
  status?: string;
  memo?: string;
  from_address?: string;
  to_address?: string;
}): Promise<Transaction> {
  const data = await request<{ transaction: Transaction }>(`${API_BASE}/transactions`, {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return data.transaction;
}

export async function getDashboard(): Promise<DashboardData> {
  return request<DashboardData>(`${API_BASE}/dashboard`);
}

export async function getNetworkStatus(): Promise<NetworkStatus> {
  const data = await request<{ status: NetworkStatus }>(`${API_BASE}/network-status`);
  return data.status;
}

export async function getSolanaBalance(address: string): Promise<{ balance: number; lamports: number }> {
  return request(`${API_BASE}/solana/balance/${address}`);
}

export async function clearAllData(): Promise<void> {
  await request(`${API_BASE}/user/data`, { method: 'DELETE' });
}
