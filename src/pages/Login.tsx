import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, TOKEN_KEY } from '../api';

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { token } = await api.login(password);
      localStorage.setItem(TOKEN_KEY, token);
      navigate('/clients', { replace: true });
    } catch {
      setError('Senha inválida');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="center">
      <form className="card login" onSubmit={handleSubmit}>
        <h1>CECONNECT Painel</h1>
        <label>
          Senha
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
