import { Link, useLocation } from 'react-router-dom';

export default function TabBar() {
  const { pathname } = useLocation();
  const active = (p) => pathname === p ? { fontWeight: '700' } : {};
  
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      display: 'flex',
      gap: 16,
      justifyContent: 'space-around',
      padding: 12,
      borderTop: '1px solid #eee',
      background: '#fff'
    }}>
      <Link style={active('/')} to="/">🏠 Главная</Link>
      <Link style={active('/sessions')} to="/sessions">📆 Сессии</Link>
      <Link style={active('/profile')} to="/profile">👤 Профиль</Link>
    </nav>
  );
}



