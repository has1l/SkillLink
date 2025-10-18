// SkillLink WebApp - Main Application Logic

// Global state
const state = {
  currentTab: 'home',
  user: null,
  initData: '',
  skills: [],
  sessions: { incoming: [], outgoing: [] },
  searchResults: []
};

// API Base URL
const API_BASE = window.location.origin;

// Initialize Telegram WebApp
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  state.initData = tg.initData || '';
}

// Utility: API Call
async function apiCall(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API error');
    }
    
    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

// Check if running in Telegram
function checkTelegramEnvironment() {
  if (!state.initData) {
    document.getElementById('content').innerHTML = `
      <div class="error">
        <h3>⚠️ Ошибка</h3>
        <p>Откройте приложение из Telegram бота</p>
      </div>
    `;
    return false;
  }
  return true;
}

// Initialize App
async function initApp() {
  if (!checkTelegramEnvironment()) return;

  try {
    // Authenticate user
    const authData = await apiCall('/api/auth/telegram', {
      method: 'POST',
      body: JSON.stringify({ initData: state.initData })
    });
    
    state.user = authData.user;
    
    // Setup tab navigation
    setupTabs();
    
    // Show home tab by default
    showTab('home');
    
  } catch (error) {
    document.getElementById('content').innerHTML = `
      <div class="error">
        <h3>⚠️ Ошибка авторизации</h3>
        <p>${error.message}</p>
      </div>
    `;
  }
}

// Setup tabs
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      
      // Update active state
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Show tab content
      showTab(tab);
    });
  });
}

// Show tab content
async function showTab(tab) {
  state.currentTab = tab;
  const content = document.getElementById('content');
  
  content.innerHTML = `
    <div class="loading">
      <div class="loading-spinner"></div>
      <div class="loading-text">Загрузка...</div>
    </div>
  `;
  
  try {
    switch (tab) {
      case 'home':
        await renderHomeTab(content);
        break;
      case 'activities':
        await renderActivitiesTab(content);
        break;
      case 'profile':
        await renderProfileTab(content);
        break;
    }
  } catch (error) {
    content.innerHTML = `
      <div class="error">
        <h3>⚠️ Ошибка</h3>
        <p>${error.message}</p>
      </div>
    `;
  }
}

// HOME TAB: Search and feed
async function renderHomeTab(container) {
  // Load all skills
  const data = await apiCall('/api/search?limit=50');
  state.searchResults = data.skills || [];
  
  container.innerHTML = `
    <div class="search-form">
      <input 
        type="text" 
        class="search-input" 
        placeholder="🔍 Поиск по навыкам..."
        id="search-input"
        oninput="handleSearchInput(event)"
      >
    </div>
    
    <div id="skills-container"></div>
  `;
  
  renderSkillsList(state.searchResults);
}

function renderSkillsList(skills) {
  const container = document.getElementById('skills-container');
  
  if (skills.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📭</div>
        <div class="empty-state-title">Навыки не найдены</div>
        <div class="empty-state-description">Попробуйте изменить поисковый запрос или добавьте свой первый навык в профиле</div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = skills.map(skill => {
    const userName = skill.user.username || skill.user.name || 'Аноним';
    const userInitial = userName.charAt(0).toUpperCase();
    const modeClass = skill.mode === 'GIVE' ? 'give' : 'want';
    const modeText = skill.mode === 'GIVE' ? 'Предлагаю' : 'Ищу';
    
    return `
      <div class="skill-card">
        <div class="skill-card-header">
          <div class="skill-card-avatar">${userInitial}</div>
          <div class="skill-card-user-info">
            <div class="skill-card-user-name">${escapeHtml(userName)}</div>
            ${skill.user.city ? `
              <div class="skill-card-user-location">${escapeHtml(skill.user.city)}</div>
            ` : ''}
          </div>
          <div class="skill-card-mode ${modeClass}">${modeText}</div>
        </div>
        
        <div class="skill-card-content">
          <div class="skill-card-title">${escapeHtml(skill.title)}</div>
          ${skill.description ? `
            <div class="skill-card-description">${escapeHtml(skill.description)}</div>
          ` : ''}
          ${skill.tags && skill.tags.length > 0 ? `
            <div class="skill-card-tags">
              ${skill.tags.map(tag => `<span class="skill-card-tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
          ` : ''}
        </div>
        
        <div class="skill-card-actions">
          <button class="btn btn-primary btn-full" onclick="requestSession(${skill.user.id}, ${skill.id})">
            📨 Оставить заявку
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Handle search input with debouncing
let searchTimeout;
function handleSearchInput(event) {
  const query = event.target.value;
  
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(async () => {
    try {
      const data = await apiCall(`/api/search?query=${encodeURIComponent(query)}&limit=50`);
      state.searchResults = data.skills || [];
      renderSkillsList(state.searchResults);
    } catch (error) {
      console.error('Search error:', error);
      // Show error in UI instead of alert
      const container = document.getElementById('skills-container');
      container.innerHTML = `
        <div class="error">
          <h3>⚠️ Ошибка поиска</h3>
          <p>${error.message}</p>
        </div>
      `;
    }
  }, 300); // 300ms debounce
}

async function handleSearch(event) {
  event.preventDefault();
  const query = document.getElementById('search-input').value;
  
  try {
    const data = await apiCall(`/api/search?query=${encodeURIComponent(query)}&limit=50`);
    state.searchResults = data.skills || [];
    renderSkillsList(state.searchResults);
  } catch (error) {
    alert('Ошибка поиска: ' + error.message);
  }
}

async function requestSession(toUserId, skillId) {
  const message = prompt('Сообщение (опционально):');
  if (message === null) return; // User cancelled
  
  try {
    await apiCall('/api/sessions/request', {
      method: 'POST',
      body: JSON.stringify({
        initData: state.initData,
        toUserId,
        skillId,
        message: message || undefined
      })
    });
    
    alert('✅ Заявка отправлена!');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

// ACTIVITIES TAB: Session requests
async function renderActivitiesTab(container) {
  const data = await apiCall(`/api/sessions/my?initData=${encodeURIComponent(state.initData)}`);
  state.sessions = data;
  
  const incomingCount = state.sessions.incoming?.length || 0;
  const outgoingCount = state.sessions.outgoing?.length || 0;
  const pendingCount = state.sessions.incoming?.filter(s => s.status === 'PENDING').length || 0;
  
  container.innerHTML = `
    <div class="activities-header">
      <h2>📋 Активности</h2>
      ${pendingCount > 0 ? `
        <div class="pending-badge">
          ${pendingCount} ожидает
        </div>
      ` : ''}
    </div>
    
    <div class="activities-tabs">
      <button class="activity-tab active" data-type="incoming" onclick="switchActivityTab('incoming')">
        📥 Входящие (${incomingCount})
      </button>
      <button class="activity-tab" data-type="outgoing" onclick="switchActivityTab('outgoing')">
        📤 Исходящие (${outgoingCount})
      </button>
    </div>
    
    <div id="activities-container"></div>
  `;
  
  renderActivities();
}

// Global variable for current activity tab
let currentActivityTab = 'incoming';

function switchActivityTab(type) {
  currentActivityTab = type;
  
  // Update tab buttons
  document.querySelectorAll('.activity-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-type="${type}"]`).classList.add('active');
  
  // Re-render activities
  renderActivities();
}

function renderActivities() {
  const container = document.getElementById('activities-container');
  const sessions = currentActivityTab === 'incoming' ? 
    state.sessions.incoming || [] : 
    state.sessions.outgoing || [];
  
  if (sessions.length === 0) {
    const typeText = currentActivityTab === 'incoming' ? 'входящих' : 'исходящих';
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${currentActivityTab === 'incoming' ? '📥' : '📤'}</div>
        <div class="empty-state-title">Нет ${typeText} заявок</div>
        <div class="empty-state-description">
          ${currentActivityTab === 'incoming' ? 
            'Заявки от других пользователей будут появляться здесь' : 
            'Ваши отправленные заявки будут отображаться здесь'
          }
        </div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = sessions.map(session => {
    const event = session.events[0];
    const message = event?.payload?.text || 'Без сообщения';
    const isIncoming = currentActivityTab === 'incoming';
    const otherUser = isIncoming ? session.from : session.to;
    const userName = otherUser.username || otherUser.name || 'Аноним';
    const userInitial = userName.charAt(0).toUpperCase();
    
    return `
      <div class="session-card">
        <div class="session-card-header">
          <div class="session-card-avatar">${userInitial}</div>
          <div class="session-card-user-info">
            <div class="session-card-user-name">
              ${isIncoming ? 'От:' : 'Кому:'} ${escapeHtml(userName)}
            </div>
            <div class="session-card-time">
              ${formatDate(session.createdAt)}
            </div>
          </div>
          <div class="session-status status-${session.status.toLowerCase()}">
            ${getStatusText(session.status)}
          </div>
        </div>
        
        <div class="session-card-content">
          <div class="session-message">${escapeHtml(message)}</div>
        </div>
        
        ${isIncoming && session.status === 'PENDING' ? `
          <div class="session-card-actions">
            <button class="btn btn-success" onclick="respondToSession(${session.id}, 'accept')">
              ✅ Принять
            </button>
            <button class="btn btn-danger" onclick="respondToSession(${session.id}, 'decline')">
              ❌ Отклонить
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// Utility function to format dates
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  
  // Less than 1 minute
  if (diff < 60000) {
    return 'только что';
  }
  
  // Less than 1 hour
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `${minutes} мин назад`;
  }
  
  // Less than 24 hours
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours} ч назад`;
  }
  
  // Less than 7 days
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000);
    return `${days} дн назад`;
  }
  
  // More than 7 days - show date
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

async function respondToSession(requestId, action) {
  try {
    await apiCall('/api/sessions/respond', {
      method: 'POST',
      body: JSON.stringify({
        initData: state.initData,
        requestId,
        action
      })
    });
    
    // Refresh activities
    await showTab('activities');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

function getStatusText(status) {
  const statusMap = {
    'PENDING': 'Ожидает',
    'AGREED': 'Принята',
    'REJECTED': 'Отклонена',
    'COMPLETED': 'Завершена'
  };
  return statusMap[status] || status;
}

// PROFILE TAB
async function renderProfileTab(container) {
  // Get current user profile
  const userData = await apiCall('/api/me', {
    method: 'POST',
    body: JSON.stringify({ initData: state.initData })
  });
  
  state.user = userData.user;
  
  // Get user's skills
  const skillsData = await apiCall(`/api/skills/my?initData=${encodeURIComponent(state.initData)}`);
  state.skills = skillsData.skills || [];
  
  const userName = state.user.name || state.user.username || 'Без имени';
  const userInitial = userName.charAt(0).toUpperCase();
  const giveSkills = state.skills.filter(skill => skill.mode === 'GIVE');
  const wantSkills = state.skills.filter(skill => skill.mode === 'WANT');
  
  container.innerHTML = `
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar-large">
          ${state.user.avatarUrl ? 
            `<img src="${state.user.avatarUrl}" alt="Avatar">` : 
            `<div class="profile-avatar-initial">${userInitial}</div>`
          }
        </div>
        <div class="profile-info">
          <h1 class="profile-name">${escapeHtml(userName)}</h1>
          <p class="profile-username">@${escapeHtml(state.user.username || 'anonymous')}</p>
          ${state.user.city ? `<p class="profile-location">📍 ${escapeHtml(state.user.city)}</p>` : ''}
          <div class="profile-stats">
            <div class="profile-stat">
              <span class="profile-stat-number">${giveSkills.length}</span>
              <span class="profile-stat-label">Предлагаю</span>
            </div>
            <div class="profile-stat">
              <span class="profile-stat-number">${wantSkills.length}</span>
              <span class="profile-stat-label">Ищу</span>
            </div>
          </div>
        </div>
      </div>
      
      <button class="btn btn-secondary btn-full" onclick="editProfile()">
        ✏️ Редактировать профиль
      </button>
    </div>
    
    <div class="skills-section">
      <div class="skills-header">
        <h2>Мои навыки</h2>
        <button class="btn btn-primary" onclick="addSkill()">
          ➕ Добавить навык
        </button>
      </div>
      
      <div class="skills-tabs">
        <button class="skill-tab active" data-mode="give" onclick="switchSkillTab('give')">
          🎁 Предлагаю (${giveSkills.length})
        </button>
        <button class="skill-tab" data-mode="want" onclick="switchSkillTab('want')">
          🔍 Ищу (${wantSkills.length})
        </button>
      </div>
      
      <div id="my-skills-container"></div>
    </div>
  `;
  
  renderMySkills();
}

// Global variable for current skill tab
let currentSkillTab = 'give';

function renderMySkills() {
  const container = document.getElementById('my-skills-container');
  
  // Filter skills by current tab
  const filteredSkills = state.skills.filter(skill => 
    currentSkillTab === 'give' ? skill.mode === 'GIVE' : skill.mode === 'WANT'
  );
  
  if (filteredSkills.length === 0) {
    const modeText = currentSkillTab === 'give' ? 'предлагаете' : 'ищете';
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${currentSkillTab === 'give' ? '🎁' : '🔍'}</div>
        <div class="empty-state-title">Нет навыков</div>
        <div class="empty-state-description">Вы пока не добавили навыки, которые ${modeText}</div>
        <button class="btn btn-primary" onclick="addSkill()" style="margin-top: 1rem;">
          ➕ Добавить первый навык
        </button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = filteredSkills.map(skill => `
    <div class="skill-item">
      <div class="skill-item-content">
        <div class="skill-item-header">
          <h4 class="skill-item-title">${escapeHtml(skill.title)}</h4>
          <span class="skill-item-mode ${skill.mode.toLowerCase()}">
            ${skill.mode === 'GIVE' ? '🎁 Предлагаю' : '🔍 Ищу'}
          </span>
        </div>
        ${skill.description ? `<p class="skill-item-description">${escapeHtml(skill.description)}</p>` : ''}
        ${skill.tags && skill.tags.length > 0 ? `
          <div class="skill-item-tags">
            ${skill.tags.map(tag => `<span class="skill-item-tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
        ` : ''}
      </div>
      <div class="skill-item-actions">
        <button class="btn btn-small btn-secondary" onclick="editSkill(${skill.id})" title="Редактировать">
          ✏️
        </button>
        <button class="btn btn-small btn-danger" onclick="deleteSkill(${skill.id})" title="Удалить">
          🗑️
        </button>
      </div>
    </div>
  `).join('');
}

function switchSkillTab(mode) {
  currentSkillTab = mode;
  
  // Update tab buttons
  document.querySelectorAll('.skill-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
  
  // Re-render skills
  renderMySkills();
}

async function editProfile() {
  const name = prompt('Имя:', state.user.name || '');
  if (name === null) return;
  
  const city = prompt('Город:', state.user.city || '');
  if (city === null) return;
  
  try {
    await apiCall('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({
        initData: state.initData,
        name,
        city
      })
    });
    
    await showTab('profile');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

async function addSkill() {
  const title = prompt('Название навыка:');
  if (!title) return;
  
  const description = prompt('Описание (опционально):');
  const tagsStr = prompt('Теги через запятую (опционально):');
  const mode = confirm('Предлагаете навык? (OK = Да, Cancel = Ищу навык)') ? 'GIVE' : 'WANT';
  
  try {
    await apiCall('/api/skills', {
      method: 'POST',
      body: JSON.stringify({
        initData: state.initData,
        title,
        description: description || undefined,
        tags: tagsStr || undefined,
        mode
      })
    });
    
    await showTab('profile');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

async function editSkill(skillId) {
  const skill = state.skills.find(s => s.id === skillId);
  if (!skill) return;
  
  const title = prompt('Название навыка:', skill.title);
  if (title === null) return;
  
  const description = prompt('Описание:', skill.description || '');
  if (description === null) return;
  
  try {
    await apiCall(`/api/skills/${skillId}`, {
      method: 'PUT',
      body: JSON.stringify({
        initData: state.initData,
        title,
        description
      })
    });
    
    await showTab('profile');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

async function deleteSkill(skillId) {
  if (!confirm('Удалить навык?')) return;
  
  try {
    await apiCall(`/api/skills/${skillId}`, {
      method: 'DELETE',
      body: JSON.stringify({ initData: state.initData })
    });
    
    await showTab('profile');
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

// Utility: Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

