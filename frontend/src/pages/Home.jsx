import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import SkillCard from '../components/SkillCard';

export default function Home() {
  const [skills, setSkills] = useState([]);
  
  useEffect(() => {
    api.get('/skills').then(r => setSkills(r.data));
  }, []);
  
  return (
    <div style={{ padding: '16px', paddingBottom: '70px' }}>
      <h2>Навыки</h2>
      <input
        placeholder="Поиск навыка…"
        style={{
          width: '100%',
          padding: 8,
          margin: '8px 0',
          borderRadius: 8,
          border: '1px solid #ddd'
        }}
      />
      <div style={{ display: 'grid', gap: 12 }}>
        {skills.map(s => <SkillCard key={s.id} skill={s} />)}
      </div>
    </div>
  );
}



