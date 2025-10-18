import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import SessionCard from '../components/SessionCard';

export default function Sessions() {
  const me = 1; // TODO: заменить на реального юзера из /auth/telegram
  const [items, setItems] = useState([]);
  
  const reload = () => api.get(`/session_requests/mine/${me}`).then(r => setItems(r.data));
  
  useEffect(reload, []);
  
  const handleAccept = async (id) => {
    await api.post(`/session_requests/${id}/accept`, { userId: me });
    reload();
  };
  
  const handleConfirm = async (id) => {
    await api.post(`/session_requests/${id}/confirm`, { userId: me });
    reload();
  };
  
  return (
    <div style={{ padding: '16px', paddingBottom: '70px' }}>
      <h2>Сессии</h2>
      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
          Пока нет активных сессий
        </div>
      )}
      {items.map(session => (
        <SessionCard
          key={session.id}
          session={session}
          currentUserId={me}
          onAccept={handleAccept}
          onConfirm={handleConfirm}
        />
      ))}
    </div>
  );
}

