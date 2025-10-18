export default function Profile() {
  return (
    <div style={{ padding: '16px', paddingBottom: '70px' }}>
      <h2>Профиль</h2>
      <div style={{
        border: '1px solid #eee',
        borderRadius: 12,
        padding: 16,
        marginTop: 12
      }}>
        <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: 8 }}>
          Имя пользователя
        </div>
        <div style={{ color: '#666', marginBottom: 12 }}>
          @username
        </div>
        <div style={{ marginBottom: 8 }}>
          📍 Город: <b>Не указан</b>
        </div>
      </div>
      
      <h3 style={{ marginTop: 20 }}>Мои навыки</h3>
      <button
        style={{
          marginTop: 10,
          padding: '10px 16px',
          borderRadius: 10,
          border: 'none',
          background: '#0088cc',
          color: 'white',
          cursor: 'pointer',
          width: '100%'
        }}
      >
        + Добавить навык
      </button>
      
      <div style={{
        marginTop: 12,
        padding: 16,
        background: '#f5f5f5',
        borderRadius: 8,
        textAlign: 'center',
        color: '#999'
      }}>
        Навыки пока не добавлены
      </div>
    </div>
  );
}



