import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, Client, CLIENT_KEY, TOKEN_KEY } from '../api';

export default function Clients() {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.clients().then(setClients).catch((e) => setError(e.message));
  }, []);

  function select(client: Client) {
    localStorage.setItem(CLIENT_KEY, JSON.stringify(client));
    navigate('/tickets');
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CLIENT_KEY);
    navigate('/login', { replace: true });
  }

  return (
    <main className="center">
      <section className="card">
        <header className="row between">
          <h1>Selecione o cliente</h1>
          <button className="ghost" onClick={logout}>Sair</button>
        </header>
        {error && <p className="error">{error}</p>}
        <ul className="list">
          {clients.map((c) => (
            <li key={c.id}>
              <button className="client" onClick={() => select(c)}>{c.name}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
