// Global variables
let token = localStorage.getItem('token');
let currentUser = null;

// Utility functions
function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type} fade-in`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
    ${message}
  `;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function showModal(title, content) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = content;
  document.getElementById('modal').style.display = 'flex';
}

function hideModal() {
  document.getElementById('modal').style.display = 'none';
}

// Dark mode
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

themeToggle.addEventListener('click', () => {
  const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  showToast(`Switched to ${newTheme} mode`, 'success');
});

// Modal close handlers
document.getElementById('modalClose').addEventListener('click', hideModal);
document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modal')) {
    hideModal();
  }
});

// Nav active state
const navBtns = document.querySelectorAll('.nav-btn');
navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

if (token) {
  (async () => {
    document.getElementById('auth').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    await loadUserProfile(); // Load user profile first
    loadDashboard();
  })();
}

// Authentication handlers
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  showLoading();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      token = data.token;
      currentUser = data.user; // Set current user data
      document.getElementById('auth').style.display = 'none';
      document.getElementById('app').style.display = 'block';
      showToast('Welcome back! 🎉', 'success');
      loadDashboard();
    } else {
      showToast(data.message, 'error');
    }
  } catch (error) {
    showToast('Login failed. Please try again.', 'error');
  }
  hideLoading();
});

function showAuthForm(formId) {
  const forms = ['loginForm', 'signupForm', 'forgotPasswordForm'];
  forms.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.style.display = id === formId ? 'flex' : 'none';
  });

  const forgotBack = document.getElementById('forgotPasswordBack');
  if (forgotBack) {
    forgotBack.style.display = formId === 'forgotPasswordForm' ? 'block' : 'none';
  }
}

document.getElementById('showSignup').addEventListener('click', (e) => {
  e.preventDefault();
  showAuthForm('signupForm');
});

document.getElementById('showForgotPassword').addEventListener('click', (e) => {
  e.preventDefault();
  showAuthForm('forgotPasswordForm');
});

document.getElementById('backToLogin').addEventListener('click', (e) => {
  e.preventDefault();
  showAuthForm('loginForm');
});

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  showLoading();
  const username = document.getElementById('username').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  try {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      token = data.token;
      document.getElementById('auth').style.display = 'none';
      document.getElementById('app').style.display = 'block';
      showToast('Account created successfully! 🎉', 'success');
      loadDashboard();
    } else {
      showToast(data.message, 'error');
    }
  } catch (error) {
    showToast('Signup failed. Please try again.', 'error');
  }
  hideLoading();
});

document.getElementById('forgotPasswordForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  showLoading();
  const email = document.getElementById('resetEmail').value;
  const newPassword = document.getElementById('resetPassword').value;
  const confirmPassword = document.getElementById('resetConfirmPassword').value;

  try {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, newPassword, confirmPassword })
    });
    const data = await res.json();

    if (res.ok) {
      showToast(data.message, 'success');
      showAuthForm('loginForm');
    } else {
      showToast(data.message, 'error');
    }
  } catch (error) {
    showToast('Password reset failed. Please try again.', 'error');
  }
  hideLoading();
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  logout();
});

function logout() {
  localStorage.removeItem('token');
  token = null;
  currentUser = null;
  document.getElementById('app').style.display = 'none';
  document.getElementById('auth').style.display = 'block';
  showToast('Logged out successfully', 'success');
}

// Navigation handlers
document.getElementById('dashboardBtn').addEventListener('click', loadDashboard);
document.getElementById('tasksBtn').addEventListener('click', loadTasks);
document.getElementById('topicsBtn').addEventListener('click', loadTopics);
document.getElementById('certsBtn').addEventListener('click', loadCertifications);
document.getElementById('notesBtn').addEventListener('click', loadNotes);
document.getElementById('calendarBtn').addEventListener('click', loadCalendar);
document.getElementById('resourcesBtn').addEventListener('click', loadResources);
document.getElementById('achievementsBtn').addEventListener('click', loadAchievements);
document.getElementById('profileBtn').addEventListener('click', loadProfile);


async function loadUserProfile() {
  try {
    const res = await fetch('/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (res.ok) {
      currentUser = data.user;
    } else {
      console.error('Failed to load user profile:', data.message);
      // If profile fails, try to logout and redirect to login
      logout();
    }
  } catch (error) {
    console.error('Error loading user profile:', error);
    logout();
  }
}

async function loadDashboard() {
  showLoading();
  try {
    const res = await fetch('/api/dashboard', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (!res.ok) {
      showToast('Failed to load dashboard data', 'error');
      return;
    }

    document.getElementById('content').innerHTML = `
      <!-- Welcome Section -->
      <div class="card fade-in welcome-card">
        <div class="welcome-content">
          <div class="welcome-text">
            <h2><i class="fas fa-user"></i> Welcome back, Coder!</h2>
          </div>
          <div class="quick-actions">
            <button onclick="showAddTaskModal()" class="btn-primary">
              <i class="fas fa-plus"></i> Add Task
            </button>
            <button onclick="loadCalendar()" class="btn-secondary">
              <i class="fas fa-calendar"></i> View Calendar
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Overview -->
      <div class="stats-overview">
        <div class="stat-card primary">
          <div class="stat-icon">
            <i class="fas fa-brain"></i>
          </div>
          <div class="stat-content">
            <h3>${data.totalProblemsSolved || 0}</h3>
            <p>Problems Solved</p>
          </div>
        </div>

        <div class="stat-card success">
          <div class="stat-icon">
            <i class="fas fa-code"></i>
          </div>
          <div class="stat-content">
            <h3>${data.completedTopics || 0}/${data.totalTopics || 0}</h3>
            <p>Topics Completed</p>
          </div>
        </div>

        <div class="stat-card warning">
          <div class="stat-icon">
            <i class="fas fa-fire"></i>
          </div>
          <div class="stat-content">
            <h3>${data.dailyStreak || 0}</h3>
            <p>Day Streak</p>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-links-card">
        <h3><i class="fas fa-bolt"></i> Quick Actions</h3>
        <div class="quick-links">
          <a href="#" onclick="loadTasks()" class="quick-link">
            <i class="fas fa-tasks"></i>
            <span>Tasks</span>
          </a>
          <a href="#" onclick="loadTopics()" class="quick-link">
            <i class="fas fa-code"></i>
            <span>Topics</span>
          </a>
          <a href="#" onclick="loadCalendar()" class="quick-link">
            <i class="fas fa-calendar"></i>
            <span>Calendar</span>
          </a>
          <a href="#" onclick="loadProfile()" class="quick-link">
            <i class="fas fa-user"></i>
            <span>Profile</span>
          </a>
        </div>
      </div>
    `;

  } catch (error) {
    showToast('Failed to load dashboard', 'error');
    console.error('Dashboard error:', error);
  }
  hideLoading();
}

function calculateOverallProgress(data) {
  const totalItems = (data.totalProblemsSolved || 0) + (data.completedTopics || 0) + (data.completedCertifications || 0);
  const maxPossible = 100; // Arbitrary scale
  return Math.min((totalItems / maxPossible) * 100, 100);
}

function loadProgressChart(data) {
  const ctx = document.getElementById('progressChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Problems Solved', 'Topics Completed', 'Certifications'],
      datasets: [{
        data: [data.totalProblemsSolved || 0, data.completedTopics || 0, data.completedCertifications || 0],
        backgroundColor: [
          'rgba(79, 70, 229, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
        }
      }
    }
  });
}

function loadActivityChart(data) {
  const ctx = document.getElementById('activityChart');
  if (!ctx) return;

  // Mock weekly data - in a real app, this would come from the backend
  const weeklyData = [12, 19, 8, 15, 22, 18, data.dailyStreak || 0];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Tasks Completed',
        data: weeklyData,
        borderColor: 'rgba(79, 70, 229, 1)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
        },
        x: {
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
        }
      }
    }
  });
}

async function loadRecentActivity() {
  try {
    // This would need backend support for activity logs
    // For now, show a placeholder
    document.getElementById('recentActivity').innerHTML = `
      <div class="activity-item">
        <i class="fas fa-info-circle"></i>
        <span>No recent activity</span>
      </div>
    `;
  } catch (error) {
    console.error('Activity load error:', error);
  }
}

async function loadTasks() {
  showLoading();
  try {
    const res = await fetch('/api/tasks', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const tasks = await res.json();

    if (!res.ok) {
      showToast('Failed to load tasks', 'error');
      return;
    }

    let html = `
      <div class="card fade-in">
        <h2><i class="fas fa-tasks"></i> Daily Tasks</h2>
        <div class="search-container">
          <input type="text" id="taskSearch" class="search-input" placeholder="Search tasks...">
          <i class="fas fa-search search-icon"></i>
        </div>
        <div class="task-list" id="taskList">
    `;

    tasks.forEach(task => {
      const completedClass = task.completed ? 'task-completed' : '';
      const priorityClass = task.priority ? `priority-${task.priority.toLowerCase()}` : '';
      const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '';
      const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

      html += `
        <div class="task-item ${completedClass} ${isOverdue ? 'overdue' : ''}" data-id="${task._id}">
          <div class="task-content">
            <span class="task-title">${task.title}</span>
            ${task.priority ? `<span class="priority-badge ${priorityClass}">${task.priority}</span>` : ''}
            ${dueDate ? `<small style="color: ${isOverdue ? 'var(--danger-color)' : 'var(--text-color)'}">Due: ${dueDate}</small>` : ''}
          </div>
          <div class="task-actions">
            <button onclick="toggleTask('${task._id}', ${task.completed})" class="btn-secondary" title="${task.completed ? 'Mark incomplete' : 'Mark complete'}">
              <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
            </button>
            <button onclick="editTask('${task._id}')" class="btn-secondary" title="Edit task">
              <i class="fas fa-edit"></i>
            </button>
            <button onclick="deleteTask('${task._id}')" class="btn-secondary" title="Delete task">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      `;
    });

    html += `
        </div>
        <button onclick="showAddTaskModal()" class="btn-primary" style="margin-top: 1rem;">
          <i class="fas fa-plus"></i> Add New Task
        </button>
      </div>
    `;

    document.getElementById('content').innerHTML = html;

    // Add search functionality
    document.getElementById('taskSearch').addEventListener('input', filterTasks);

  } catch (error) {
    showToast('Failed to load tasks', 'error');
    console.error('Tasks load error:', error);
  }
  hideLoading();
}

function filterTasks() {
  const searchTerm = document.getElementById('taskSearch').value.toLowerCase();
  const tasks = document.querySelectorAll('.task-item');

  tasks.forEach(task => {
    const title = task.querySelector('.task-title').textContent.toLowerCase();
    if (title.includes(searchTerm)) {
      task.style.display = 'flex';
    } else {
      task.style.display = 'none';
    }
  });
}

function showAddTaskModal(specificDate = null) {
  const modalContent = `
    <form id="addTaskForm">
      <div class="form-group">
        <label for="taskTitle">Task Title</label>
        <input type="text" id="taskTitle" required>
      </div>
      <div class="form-group">
        <label for="taskPriority">Priority</label>
        <select id="taskPriority">
          <option value="">No Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div class="form-group">
        <label for="taskDueDate">Due Date</label>
        <input type="date" id="taskDueDate" value="${specificDate || ''}" required>
      </div>
      <button type="submit" class="btn-primary">Add Task</button>
    </form>
  `;

  showModal('Add New Task', modalContent);

  document.getElementById('addTaskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await addTask();
    hideModal();
  });
}

async function addTask() {
  const title = document.getElementById('taskTitle').value;
  const priority = document.getElementById('taskPriority').value;
  const dueDate = document.getElementById('taskDueDate').value;

  try {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ title, priority: priority || undefined, dueDate: dueDate || undefined })
    });

    if (res.ok) {
      showToast('Task added successfully!', 'success');
      loadTasks();
    } else {
      showToast('Failed to add task', 'error');
    }
  } catch (error) {
    showToast('Failed to add task', 'error');
    console.error('Add task error:', error);
  }
}

async function toggleTask(id, completed) {
  try {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ completed: !completed })
    });

    if (res.ok) {
      showToast(completed ? 'Task marked incomplete' : 'Task completed! 🎉', 'success');
      loadTasks();
    } else {
      showToast('Failed to update task', 'error');
    }
  } catch (error) {
    showToast('Failed to update task', 'error');
    console.error('Toggle task error:', error);
  }
}

async function editTask(id) {
  // This would need backend support for getting single task
  showToast('Edit functionality coming soon!', 'info');
}

async function deleteTask(id) {
  if (confirm('Are you sure you want to delete this task?')) {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        showToast('Task deleted successfully', 'success');
        loadTasks();
      } else {
        showToast('Failed to delete task', 'error');
      }
    } catch (error) {
      showToast('Failed to delete task', 'error');
      console.error('Delete task error:', error);
    }
  }
}

async function loadTopics() {
  const res = await fetch('/api/topics', {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
  const topics = await res.json();
  let html = '<div class="card"><h2><i class="fas fa-code"></i> DSA Topics</h2><div class="topic-list">';
  topics.forEach(topic => {
    html += `<div class="topic-item">
      <div>
        <strong>${topic.name}</strong> - ${topic.status} - Problems: ${topic.problemsSolved}
      </div>
      <button onclick="updateTopic('${topic._id}')" class="btn-secondary">
        <i class="fas fa-edit"></i>
      </button>
    </div>`;
  });
  html += '</div><form id="topicForm"><div class="form-group"><input type="text" id="topicName" placeholder="Topic Name" required></div><div class="form-group"><select id="difficulty"><option>Easy</option><option>Medium</option><option>Hard</option></select></div><button type="submit" class="btn-primary">Add Topic</button></form></div>';
  document.getElementById('content').innerHTML = html;
  document.getElementById('topicForm').addEventListener('submit', addTopic);
}

async function addTopic(e) {
  e.preventDefault();
  const name = document.getElementById('topicName').value;
  const difficulty = document.getElementById('difficulty').value;
  await fetch('/api/topics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    body: JSON.stringify({ name, difficulty })
  });
  loadTopics();
}

async function updateTopic(id) {
  const status = prompt('Status: Not Started, In Progress, Completed');
  const problemsSolved = prompt('Problems Solved');
  await fetch(`/api/topics/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    body: JSON.stringify({ status, problemsSolved: parseInt(problemsSolved) })
  });
  loadTopics();
}

async function loadCertifications() {
  const res = await fetch('/api/certifications', {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
  const certs = await res.json();
  let html = '<div class="card"><h2><i class="fas fa-certificate"></i> Certifications</h2><div class="cert-list">';
  certs.forEach(cert => {
    html += `<div class="cert-item">
      <div>
        <strong>${cert.courseName}</strong> - ${cert.platform} - ${cert.completionStatus ? 'Completed' : 'In Progress'}
      </div>
    </div>`;
  });
  html += '</div><form id="certForm"><div class="form-group"><input type="text" id="courseName" placeholder="Course Name" required></div><div class="form-group"><input type="text" id="platform" placeholder="Platform" required></div><div class="form-group"><input type="url" id="certificateLink" placeholder="Certificate Link"></div><button type="submit" class="btn-primary">Add Certification</button></form></div>';
  document.getElementById('content').innerHTML = html;
  document.getElementById('certForm').addEventListener('submit', addCertification);
}

async function addCertification(e) {
  e.preventDefault();
  const courseName = document.getElementById('courseName').value;
  const platform = document.getElementById('platform').value;
  const certificateLink = document.getElementById('certificateLink').value;
  await fetch('/api/certifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    body: JSON.stringify({ courseName, platform, certificateLink })
  });
  loadCertifications();
}

async function loadNotes() {
  const res = await fetch('/api/notes', {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
  const notes = await res.json();
  let html = '<div class="card"><h2><i class="fas fa-sticky-note"></i> Notes</h2><div class="note-list">';
  notes.forEach(note => {
    html += `<div class="note-item">
      <div>
        <strong>${note.title}</strong><br>
        ${note.content}
      </div>
    </div>`;
  });
  html += '</div><form id="noteForm"><div class="form-group"><input type="text" id="noteTitle" placeholder="Note Title" required></div><div class="form-group"><textarea id="noteContent" placeholder="Content" required></textarea></div><button type="submit" class="btn-primary">Add Note</button></form></div>';
  document.getElementById('content').innerHTML = html;
  document.getElementById('noteForm').addEventListener('submit', addNote);
}

async function addNote(e) {
  e.preventDefault();
  const title = document.getElementById('noteTitle').value;
  const content = document.getElementById('noteContent').value;
  await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    body: JSON.stringify({ title, content })
  });
  loadNotes();
}

// New enhanced functions
// Calendar state
let currentCalendarMonth = new Date().getMonth();
let currentCalendarYear = new Date().getFullYear();

async function loadCalendar() {
  showLoading();
  try {
    // Get tasks with due dates
    const tasksRes = await fetch('/api/tasks', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const tasks = await tasksRes.json();

    const calendarHTML = generateCalendarHTML(currentCalendarMonth, currentCalendarYear, tasks);
    document.getElementById('content').innerHTML = calendarHTML;

    // Add event listeners for calendar navigation
    document.getElementById('prevMonth').addEventListener('click', () => navigateMonth(-1));
    document.getElementById('nextMonth').addEventListener('click', () => navigateMonth(1));
    document.getElementById('todayBtn').addEventListener('click', () => goToToday());

  } catch (error) {
    showToast('Failed to load calendar', 'error');
    console.error('Calendar load error:', error);
  }
  hideLoading();
}

function generateCalendarHTML(month, year, tasks) {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December'];

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  let html = `
    <div class="card fade-in calendar">
      <div class="calendar-header">
        <button id="prevMonth" class="btn-secondary">&larr;</button>
        <h2><i class="fas fa-calendar-alt"></i> ${monthNames[month]} ${year}</h2>
        <div class="calendar-actions">
          <button id="todayBtn" class="btn-secondary">Today</button>
          <button id="nextMonth" class="btn-secondary">&rarr;</button>
        </div>
      </div>
      <div class="calendar-grid">
        <div class="calendar-day header">Sun</div>
        <div class="calendar-day header">Mon</div>
        <div class="calendar-day header">Tue</div>
        <div class="calendar-day header">Wed</div>
        <div class="calendar-day header">Thu</div>
        <div class="calendar-day header">Fri</div>
        <div class="calendar-day header">Sat</div>
  `;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const isCurrentMonth = currentDate.getMonth() === month;
    const isToday = currentDate.getTime() === today.getTime();
    const dayTasks = tasks.filter(task =>
      task.dueDate && new Date(task.dueDate).toDateString() === currentDate.toDateString()
    );
    const completedTasks = dayTasks.filter(task => task.completed);
    const pendingTasks = dayTasks.filter(task => !task.completed);

    const dayClass = `calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''} ${dayTasks.length > 0 ? 'has-tasks' : ''}`;

    html += `<div class="${dayClass}" onclick="showDayTasks('${currentDate.toISOString().split('T')[0]}')">
      <div class="day-number">${currentDate.getDate()}</div>
      ${pendingTasks.length > 0 ? `<div class="task-indicator pending">${pendingTasks.length}</div>` : ''}
      ${completedTasks.length > 0 ? `<div class="task-indicator completed">${completedTasks.length}</div>` : ''}
    </div>`;
  }

  html += `
      </div>
      <div class="calendar-legend">
        <div class="legend-item">
          <div class="task-indicator pending"></div>
          <span>Pending Tasks</span>
        </div>
        <div class="legend-item">
          <div class="task-indicator completed"></div>
          <span>Completed Tasks</span>
        </div>
      </div>
    </div>
  `;

  return html;
}

function navigateMonth(direction) {
  currentCalendarMonth += direction;
  if (currentCalendarMonth < 0) {
    currentCalendarMonth = 11;
    currentCalendarYear--;
  } else if (currentCalendarMonth > 11) {
    currentCalendarMonth = 0;
    currentCalendarYear++;
  }
  loadCalendar();
}

function goToToday() {
  const today = new Date();
  currentCalendarMonth = today.getMonth();
  currentCalendarYear = today.getFullYear();
  loadCalendar();
  showToast('Jumped to today!', 'success');
}

function showDayTasks(date) {
  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  showModal(`Tasks for ${formattedDate}`, `
    <div id="dayTasksContent">
      <p>Loading tasks...</p>
    </div>
    <button onclick="showAddTaskModal('${date}')" class="btn-primary" style="margin-top: 1rem;">
      <i class="fas fa-plus"></i> Add Task for This Day
    </button>
  `);

  loadDayTasks(date);
}

async function loadDayTasks(date) {
  try {
    const res = await fetch('/api/tasks', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const tasks = await res.json();

    const dayTasks = tasks.filter(task =>
      task.dueDate && new Date(task.dueDate).toISOString().split('T')[0] === date
    );

    let html = '';
    if (dayTasks.length === 0) {
      html = '<p>No tasks for this day.</p>';
    } else {
      dayTasks.forEach(task => {
        const completedClass = task.completed ? 'task-completed' : '';
        const priorityClass = task.priority ? `priority-${task.priority.toLowerCase()}` : '';
        html += `
          <div class="task-item ${completedClass}" style="margin-bottom: 0.5rem;">
            <div class="task-content">
              <span class="task-title">${task.title}</span>
              ${task.priority ? `<span class="priority-badge ${priorityClass}">${task.priority}</span>` : ''}
            </div>
            <div class="task-actions">
              <button onclick="toggleTask('${task._id}', ${task.completed})" class="btn-secondary" title="${task.completed ? 'Mark incomplete' : 'Mark complete'}">
                <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
              </button>
            </div>
          </div>
        `;
      });
    }

    document.getElementById('dayTasksContent').innerHTML = html;
  } catch (error) {
    document.getElementById('dayTasksContent').innerHTML = '<p>Failed to load tasks.</p>';
    console.error('Load day tasks error:', error);
  }
}

async function loadResources() {
  showLoading();
  const resources = [
    {
      name: 'LeetCode',
      description: 'Practice coding problems',
      url: 'https://leetcode.com',
      icon: 'fas fa-code',
      color: '#FFA116'
    },
    {
      name: 'GeeksforGeeks',
      description: 'Learn DSA concepts',
      url: 'https://geeksforgeeks.org',
      icon: 'fas fa-book-open',
      color: '#0F9D58'
    },
    {
      name: 'HackerRank',
      description: 'Coding challenges and interviews',
      url: 'https://hackerrank.com',
      icon: 'fas fa-terminal',
      color: '#00EA64'
    },
    {
      name: 'CodeChef',
      description: 'Competitive programming',
      url: 'https://codechef.com',
      icon: 'fas fa-chess-knight',
      color: '#5B4638'
    },
    {
      name: 'InterviewBit',
      description: 'Interview preparation',
      url: 'https://interviewbit.com',
      icon: 'fas fa-user-tie',
      color: '#6B46C1'
    },
    {
      name: 'Coursera',
      description: 'Online courses and certifications',
      url: 'https://coursera.org',
      icon: 'fas fa-graduation-cap',
      color: '#0056D2'
    }
  ];

  let html = `
    <div class="card fade-in">
      <h2><i class="fas fa-book"></i> Learning Resources</h2>
      <p>Explore these platforms to enhance your coding skills and prepare for placements.</p>
      <div class="resource-grid">
  `;

  resources.forEach(resource => {
    html += `
      <a href="${resource.url}" target="_blank" class="resource-card" style="border-left: 4px solid ${resource.color}">
        <i class="${resource.icon}" style="color: ${resource.color}"></i>
        <h3>${resource.name}</h3>
        <p>${resource.description}</p>
      </a>
    `;
  });

  html += `
      </div>
    </div>
  `;

  document.getElementById('content').innerHTML = html;
  hideLoading();
}

async function loadAchievements() {
  showLoading();
  try {
    // Get user stats for achievements
    const dashboardRes = await fetch('/api/dashboard', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const stats = await dashboardRes.json();

    const achievements = [
      {
        id: 'first_task',
        title: 'Getting Started',
        description: 'Complete your first task',
        icon: 'fas fa-play',
        unlocked: stats.dailyStreak > 0,
        requirement: 'Complete 1 task'
      },
      {
        id: 'streak_7',
        title: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        icon: 'fas fa-fire',
        unlocked: stats.dailyStreak >= 7,
        requirement: '7-day streak'
      },
      {
        id: 'problems_50',
        title: 'Problem Solver',
        description: 'Solve 50 problems',
        icon: 'fas fa-brain',
        unlocked: stats.totalProblemsSolved >= 50,
        requirement: 'Solve 50 problems'
      },
      {
        id: 'topics_10',
        title: 'Topic Master',
        description: 'Complete 10 topics',
        icon: 'fas fa-code',
        unlocked: stats.completedTopics >= 10,
        requirement: 'Complete 10 topics'
      },
      {
        id: 'certifications_3',
        title: 'Certified',
        description: 'Earn 3 certifications',
        icon: 'fas fa-certificate',
        unlocked: stats.completedCertifications >= 3,
        requirement: 'Earn 3 certifications'
      },
      {
        id: 'streak_30',
        title: 'Consistency King',
        description: 'Maintain a 30-day streak',
        icon: 'fas fa-crown',
        unlocked: stats.dailyStreak >= 30,
        requirement: '30-day streak'
      }
    ];

    let html = `
      <div class="card fade-in">
        <h2><i class="fas fa-trophy"></i> Achievements</h2>
        <p>Track your progress and unlock achievements as you prepare for placements.</p>
        <div class="achievement-grid">
    `;

    achievements.forEach(achievement => {
      const statusClass = achievement.unlocked ? 'unlocked' : 'locked';
      html += `
        <div class="achievement-card ${statusClass}">
          <i class="${achievement.icon} ${statusClass}"></i>
          <h3>${achievement.title}</h3>
          <p>${achievement.description}</p>
          <small>${achievement.requirement}</small>
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;

    document.getElementById('content').innerHTML = html;

  } catch (error) {
    showToast('Failed to load achievements', 'error');
    console.error('Achievements load error:', error);
  }
  hideLoading();
}

// Profile Management
async function loadProfile() {
  showLoading();
  try {
    const res = await fetch('/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (!res.ok) {
      showToast('Failed to load profile', 'error');
      return;
    }

    const user = data.user;
    document.getElementById('content').innerHTML = `
      <div class="card fade-in">
        <h2><i class="fas fa-user"></i> Profile Settings</h2>
        <div class="profile-header">
          <div class="profile-avatar">
            ${user.avatar ? `<img src="${user.avatar}" alt="Avatar">` : '<i class="fas fa-user-circle"></i>'}
          </div>
          <div class="profile-info">
            <h3>${user.fullName || user.username}</h3>
            <p>${user.email}</p>
            ${user.bio ? `<p class="bio">${user.bio}</p>` : ''}
          </div>
        </div>

        <div class="profile-stats">
          <div class="stat-item">
            <span class="stat-number">${user.experience || 'Not set'}</span>
            <span class="stat-label">Experience</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">${user.targetRole || 'Not set'}</span>
            <span class="stat-label">Target Role</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">${user.skills ? user.skills.length : 0}</span>
            <span class="stat-label">Skills</span>
          </div>
        </div>

        <div class="profile-actions">
          <button onclick="showEditProfileModal()" class="btn-primary">
            <i class="fas fa-edit"></i> Edit Profile
          </button>
          <button onclick="showChangePasswordModal()" class="btn-secondary">
            <i class="fas fa-key"></i> Change Password
          </button>
        </div>
      </div>

      <div class="card fade-in">
        <h2><i class="fas fa-link"></i> Social Links</h2>
        <div class="social-links">
          ${user.linkedinUrl ? `<a href="${user.linkedinUrl}" target="_blank" class="social-link linkedin"><i class="fab fa-linkedin"></i> LinkedIn</a>` : '<p class="no-link">No LinkedIn profile linked</p>'}
          ${user.githubUrl ? `<a href="${user.githubUrl}" target="_blank" class="social-link github"><i class="fab fa-github"></i> GitHub</a>` : '<p class="no-link">No GitHub profile linked</p>'}
          ${user.portfolioUrl ? `<a href="${user.portfolioUrl}" target="_blank" class="social-link portfolio"><i class="fas fa-globe"></i> Portfolio</a>` : '<p class="no-link">No portfolio linked</p>'}
        </div>
      </div>

      <div class="card fade-in">
        <h2><i class="fas fa-building"></i> Career Preferences</h2>
        <div class="career-info">
          <div class="info-item">
            <strong>Location:</strong> ${user.location || 'Not specified'}
          </div>
          <div class="info-item">
            <strong>Preferred Companies:</strong> ${user.preferredCompanies && user.preferredCompanies.length > 0 ? user.preferredCompanies.join(', ') : 'Not specified'}
          </div>
          <div class="info-item">
            <strong>Skills:</strong> ${user.skills && user.skills.length > 0 ? user.skills.join(', ') : 'Not specified'}
          </div>
        </div>
      </div>
    `;

  } catch (error) {
    showToast('Failed to load profile', 'error');
    console.error('Profile load error:', error);
  }
  hideLoading();
}

function showEditProfileModal() {
  // This would fetch current profile data and show edit form
  showModal('Edit Profile', `
    <form id="editProfileForm">
      <div class="form-group">
        <label for="avatar">Profile Photo</label>
        <div class="avatar-upload">
          <input type="file" id="avatar" accept="image/*" style="display: none;">
          <div class="avatar-preview" id="avatarPreview">
            <i class="fas fa-user-circle"></i>
            <span>Click to upload photo</span>
          </div>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="firstName">First Name</label>
          <input type="text" id="firstName">
        </div>
        <div class="form-group">
          <label for="lastName">Last Name</label>
          <input type="text" id="lastName">
        </div>
      </div>
      <div class="form-group">
        <label for="bio">Bio</label>
        <textarea id="bio" rows="3" placeholder="Tell us about yourself..."></textarea>
      </div>
      <div class="form-group">
        <label for="linkedinUrl">LinkedIn URL</label>
        <input type="url" id="linkedinUrl" placeholder="https://linkedin.com/in/yourprofile">
      </div>
      <div class="form-group">
        <label for="githubUrl">GitHub URL</label>
        <input type="url" id="githubUrl" placeholder="https://github.com/yourusername">
      </div>
      <div class="form-group">
        <label for="portfolioUrl">Portfolio URL</label>
        <input type="url" id="portfolioUrl" placeholder="https://yourportfolio.com">
      </div>
      <div class="form-group">
        <label for="phone">Phone</label>
        <input type="tel" id="phone">
      </div>
      <div class="form-group">
        <label for="location">Location</label>
        <input type="text" id="location" placeholder="City, Country">
      </div>
      <div class="form-group">
        <label for="experience">Experience Level</label>
        <select id="experience">
          <option value="">Select experience</option>
          <option value="Fresher">Fresher</option>
          <option value="1-2 years">1-2 years</option>
          <option value="2-3 years">2-3 years</option>
          <option value="3-5 years">3-5 years</option>
          <option value="5+ years">5+ years</option>
        </select>
      </div>
      <div class="form-group">
        <label for="targetRole">Target Role</label>
        <input type="text" id="targetRole" placeholder="e.g., Software Engineer, Full Stack Developer">
      </div>
      <div class="form-group">
        <label for="skills">Skills (comma-separated)</label>
        <input type="text" id="skills" placeholder="JavaScript, React, Node.js, Python">
      </div>
      <div class="form-group">
        <label for="preferredCompanies">Preferred Companies (comma-separated)</label>
        <input type="text" id="preferredCompanies" placeholder="Google, Microsoft, Amazon">
      </div>
      <button type="submit" class="btn-primary">Save Changes</button>
    </form>
  `);

  // Load current profile data
  loadProfileDataForEdit();

  document.getElementById('editProfileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await updateProfile();
    hideModal();
  });

  // Avatar upload functionality
  const avatarInput = document.getElementById('avatar');
  const avatarPreview = document.getElementById('avatarPreview');

  avatarPreview.addEventListener('click', () => {
    avatarInput.click();
  });

  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        avatarPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
      };
      reader.readAsDataURL(file);
    }
  });
}

async function loadProfileDataForEdit() {
  try {
    const res = await fetch('/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (res.ok) {
      const user = data.user;
      document.getElementById('firstName').value = user.firstName || '';
      document.getElementById('lastName').value = user.lastName || '';
      document.getElementById('bio').value = user.bio || '';
      document.getElementById('linkedinUrl').value = user.linkedinUrl || '';
      document.getElementById('githubUrl').value = user.githubUrl || '';
      document.getElementById('portfolioUrl').value = user.portfolioUrl || '';
      document.getElementById('phone').value = user.phone || '';
      document.getElementById('location').value = user.location || '';
      document.getElementById('experience').value = user.experience || '';
      document.getElementById('targetRole').value = user.targetRole || '';
      document.getElementById('skills').value = user.skills ? user.skills.join(', ') : '';
      document.getElementById('preferredCompanies').value = user.preferredCompanies ? user.preferredCompanies.join(', ') : '';

      // Set avatar preview
      const avatarPreview = document.getElementById('avatarPreview');
      if (user.avatar) {
        avatarPreview.innerHTML = `<img src="${user.avatar}" alt="Current avatar">`;
      } else {
        avatarPreview.innerHTML = `<i class="fas fa-user-circle"></i><span>Click to upload photo</span>`;
      }
    }
  } catch (error) {
    console.error('Load profile data error:', error);
  }
}

async function updateProfile() {
  const avatarInput = document.getElementById('avatar');
  let avatarUrl = null;

  // Upload avatar if selected
  if (avatarInput.files && avatarInput.files[0]) {
    const formData = new FormData();
    formData.append('avatar', avatarInput.files[0]);

    try {
      const uploadRes = await fetch('/api/upload/avatar', {
        method: 'POST',
        body: formData
      });

      const uploadData = await uploadRes.json();
      if (uploadRes.ok) {
        avatarUrl = uploadData.avatarUrl;
      } else {
        showToast('Failed to upload avatar', 'error');
        return;
      }
    } catch (error) {
      showToast('Failed to upload avatar', 'error');
      console.error('Avatar upload error:', error);
      return;
    }
  }

  const profileData = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    bio: document.getElementById('bio').value.trim(),
    linkedinUrl: document.getElementById('linkedinUrl').value.trim(),
    githubUrl: document.getElementById('githubUrl').value.trim(),
    portfolioUrl: document.getElementById('portfolioUrl').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    location: document.getElementById('location').value.trim(),
    experience: document.getElementById('experience').value,
    targetRole: document.getElementById('targetRole').value.trim(),
    skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s),
    preferredCompanies: document.getElementById('preferredCompanies').value.split(',').map(c => c.trim()).filter(c => c)
  };

  // Add avatar URL if uploaded
  if (avatarUrl) {
    profileData.avatar = avatarUrl;
  }

  try {
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(profileData)
    });

    const data = await res.json();

    if (res.ok) {
      showToast('Profile updated successfully!', 'success');
      loadProfile(); // Reload profile to show updated data
    } else {
      showToast(data.message || 'Failed to update profile', 'error');
    }
  } catch (error) {
    showToast('Failed to update profile', 'error');
    console.error('Update profile error:', error);
  }
}

function showChangePasswordModal() {
  showModal('Change Password', `
    <form id="changePasswordForm">
      <div class="form-group">
        <label for="currentPassword">Current Password</label>
        <input type="password" id="currentPassword" required>
      </div>
      <div class="form-group">
        <label for="newPassword">New Password</label>
        <input type="password" id="newPassword" required minlength="6">
      </div>
      <div class="form-group">
        <label for="confirmPassword">Confirm New Password</label>
        <input type="password" id="confirmPassword" required minlength="6">
      </div>
      <button type="submit" class="btn-primary">Change Password</button>
    </form>
  `);

  document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await changePassword();
  });
}

async function changePassword() {
  const currentPassword = document.getElementById('currentPassword').value;
  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (newPassword !== confirmPassword) {
    showToast('New passwords do not match', 'error');
    return;
  }

  if (newPassword.length < 6) {
    showToast('Password must be at least 6 characters long', 'error');
    return;
  }

  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ currentPassword, newPassword })
    });

    const data = await res.json();

    if (res.ok) {
      showToast('Password changed successfully!', 'success');
      hideModal();
    } else {
      showToast(data.message || 'Failed to change password', 'error');
    }
  } catch (error) {
    showToast('Failed to change password', 'error');
    console.error('Change password error:', error);
  }
}