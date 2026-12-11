const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export const TOKEN_KEY = 'panel_token';
export const CLIENT_KEY = 'panel_client';

export interface Client {
  id: number;
  name: string;
}

export interface PanelMessage {
  id: string;
  body: string;
  fromMe: boolean;
  mediaType: string;
  mediaUrl: string | null;
  fileName: string | null;
  createdAt: string;
}

export interface PanelTicket {
  id: number;
  status: string;
  contactName: string | null;
  contactId: number | null;
  channel: string | null;
  channelId: number | null;
  queue: string | null;
  queueId: number | null;
  updatedAt: string | null;
}

export interface PanelTicketItem {
  ticket: PanelTicket;
  messages: PanelMessage[];
}

export interface TicketsResponse {
  pagination: Record<string, { total: number; hasMore: boolean }>;
  items: PanelTicketItem[];
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });

  if (res.status === 401 && !path.startsWith('/api/auth')) {
    localStorage.removeItem(TOKEN_KEY);
    window.location.href = '/login';
    throw new Error('Sessão expirada');
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erro ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  login: (password: string) =>
    request<{ token: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),
  clients: () => request<Client[]>('/api/clients'),
  tickets: (status: string) =>
    request<TicketsResponse>(`/api/tickets?status=${encodeURIComponent(status)}`),
};
