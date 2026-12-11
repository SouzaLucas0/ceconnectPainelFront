import { Navigate, Route, Routes } from 'react-router-dom';
import { TOKEN_KEY } from './api';
import Login from './pages/Login';
import Clients from './pages/Clients';
import Tickets from './pages/Tickets';

function Private({ children }: { children: JSX.Element }) {
  return localStorage.getItem(TOKEN_KEY) ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/clients" element={<Private><Clients /></Private>} />
      <Route path="/tickets" element={<Private><Tickets /></Private>} />
      <Route path="*" element={<Navigate to="/clients" replace />} />
    </Routes>
  );
}
