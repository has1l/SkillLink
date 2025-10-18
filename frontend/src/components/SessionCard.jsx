export default function SessionCard({ session, onAccept, onConfirm, currentUserId }) {
  const isFromMe = session.fromUserId === currentUserId;
  const isPending = session.status === 'PENDING';
  const isAgreed = session.status === 'AGREED';
  const isCompleted = session.status === 'COMPLETED';
  
  const statusColors = {
    PENDING: '#ff9800',
    AGREED: '#4CAF50',
    REJECTED: '#f44336',
    COMPLETED: '#2196F3'
  };
  
  const statusLabels = {
    PENDING: 'Ожидает',
    AGREED: 'Принята',
    REJECTED: 'Отклонена',
    COMPLETED: 'Завершена'
  };
  
  return (
    <div style={{
      border: '1px solid #eee',
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
      background: isCompleted ? '#f5f5f5' : 'white'
    }}>
      <div style={{ marginBottom: 8 }}>
        <b>{session.from?.username || 'User'}</b>
        <span style={{ margin: '0 8px', color: '#999' }}>→</span>
        <b>{session.to?.username || 'User'}</b>
      </div>
      
      <div style={{ 
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: 20,
        fontSize: '12px',
        fontWeight: 600,
        color: 'white',
        background: statusColors[session.status],
        marginBottom: 8
      }}>
        {statusLabels[session.status]}
      </div>
      
      <div style={{ fontSize: '12px', color: '#666', marginTop: 8 }}>
        {new Date(session.createdAt).toLocaleString('ru-RU')}
      </div>
      
      {!isFromMe && isPending && (
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button
            onClick={() => onAccept(session.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              background: '#4CAF50',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            ✓ Принять
          </button>
        </div>
      )}
      
      {isAgreed && (
        <div style={{ marginTop: 12 }}>
          <button
            onClick={() => onConfirm(session.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              background: '#2196F3',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 600,
              width: '100%'
            }}
          >
            ✓ Подтвердить завершение
          </button>
        </div>
      )}
    </div>
  );
}



