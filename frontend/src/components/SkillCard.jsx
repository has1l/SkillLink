import { api } from '../api/axios';

export default function SkillCard({ skill, me = 1 }) {
  const contact = async () => {
    await api.post('/session_requests', {
      fromUserId: me,
      toUserId: skill.userId,
      proposalText: 'Привет! Предлагаю позаниматься.'
    });
    alert('Запрос отправлен');
  };
  
  return (
    <div style={{
      border: '1px solid #eee',
      borderRadius: 12,
      padding: 12
    }}>
      <div style={{ fontWeight: 700 }}>{skill.title}</div>
      <div style={{ opacity: .7, margin: '6px 0' }}>
        {skill.description || '—'}
      </div>
      <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
        {skill.user?.username && `@${skill.user.username}`}
        {skill.mode === 'GIVE' && ' • Могу научить'}
        {skill.mode === 'WANT' && ' • Хочу научиться'}
      </div>
      <button
        onClick={contact}
        style={{
          padding: '8px 12px',
          borderRadius: 10,
          border: 'none',
          background: '#0088cc',
          color: 'white',
          cursor: 'pointer'
        }}
      >
        Связаться
      </button>
    </div>
  );
}



