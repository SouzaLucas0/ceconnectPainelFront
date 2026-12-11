import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, CLIENT_KEY, PanelTicketItem, TOKEN_KEY } from '../api';

const STATUS_OPTIONS = [
  { value: 'open', label: 'Abertos' },
  { value: 'pending', label: 'Pendentes' },
  { value: 'closed', label: 'Fechados' },
  { value: 'open,pending,closed', label: 'Todos' },
];

// Horários no fuso de Manaus, independente do fuso do navegador
const timeFormat = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Manaus',
  dateStyle: 'short',
  timeStyle: 'short',
});

export default function Tickets() {
  const navigate = useNavigate();
  const client = JSON.parse(localStorage.getItem(CLIENT_KEY) ?? 'null') as { name: string } | null;
  const [status, setStatus] = useState('open');
  const [items, setItems] = useState<PanelTicketItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!client) navigate('/clients', { replace: true });
  }, [client, navigate]);

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .tickets(status)
      .then((r) => setItems(r.items))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [status]);

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CLIENT_KEY);
    navigate('/login', { replace: true });
  }

  return (
    <main className="page">
      <header className="row between">
        <div>
          <h1>{client?.name}</h1>
          <button className="ghost small" onClick={() => navigate('/clients')}>Trocar cliente</button>
        </div>
        <div className="row">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button className="ghost" onClick={logout}>Sair</button>
        </div>
      </header>

      {loading && <p className="muted">Carregando tickets...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && items.length === 0 && <p className="muted">Nenhum ticket encontrado.</p>}

      {items.map(({ ticket, messages }) => (
        <article className="ticket" key={ticket.id}>
          <header className="ticket-head">
            <strong>{ticket.contactName ?? 'Sem nome'}</strong>
            <span>Canal: {ticket.channel ?? '-'}</span>
            <span>Fila: {ticket.queue ?? 'Sem fila'}</span>
            <span className={`badge ${ticket.status}`}>{ticket.status}</span>
          </header>

          <div className="messages">
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.fromMe ? 'out' : 'in'}`}>
                <div className="body">
                  {m.body || `[${m.mediaType}]`}
                  {m.mediaUrl && (
                    <>
                      {' '}
                      <a href={m.mediaUrl} target="_blank" rel="noreferrer">
                        {m.fileName ?? 'abrir arquivo'}
                      </a>
                    </>
                  )}
                </div>
                <time>{timeFormat.format(new Date(m.createdAt))}</time>
              </div>
            ))}
            {messages.length === 0 && <p className="muted">Sem mensagens.</p>}
          </div>
        </article>
      ))}
    </main>
  );
}
