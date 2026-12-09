// ==================== INISIALISASI & TANGGAL ====================
document.addEventListener('DOMContentLoaded', () => {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('current-date').textContent = new Date().toLocaleDateString('id-ID', options);

  loadProfile();
  renderTodos();
  renderNotes();
  renderFlashcard();
  renderKanban();
  renderLinks();
  renderMeetings();
  renderExpenses();
});

// ==================== NAVIGASI TAB ====================
const tabTitles = {
  campushub: 'CampusHub — Manajemen Kuliah & Tugas',
  studybuddy: 'StudyBuddy — Fokus & Flashcard Ujian',
  orgevent: 'OrgEvent & Kelompokku — Kolaborasi Tim',
  dailytools: 'Utilitas Harian Mahasiswa',
  profile: 'Profil Mahasiswa & Koneksi AI'
};

function switchTab(tabId) {
  document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(`tab-${tabId}`).classList.add('active');
  document.querySelector(`.nav-btn[data-tab="${tabId}"]`).classList.add('active');
  document.getElementById('page-title').textContent = tabTitles[tabId];
}

// ==================== PROFIL & API KEY ====================
function loadProfile() {
  const saved = JSON.parse(localStorage.getItem('cs_profile')) || {
    name: 'Rani Putri',
    major: 'Informatika • Sem 4',
    targetIpk: '3.85',
    seed: 'Mahasiswa',
    apiKey: ''
  };
  document.getElementById('prof-name').value = saved.name;
  document.getElementById('prof-major').value = saved.major;
  document.getElementById('prof-target-ipk').value = saved.targetIpk;
  document.getElementById('prof-avatar-seed').value = saved.seed;
  document.getElementById('prof-api-key').value = saved.apiKey;

  document.getElementById('sidebar-name').textContent = saved.name;
  document.getElementById('sidebar-major').textContent = saved.major;
  document.getElementById('sidebar-avatar').src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(saved.seed)}`;
}

document.getElementById('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const profileData = {
    name: document.getElementById('prof-name').value,
    major: document.getElementById('prof-major').value,
    targetIpk: document.getElementById('prof-target-ipk').value,
    seed: document.getElementById('prof-avatar-seed').value,
    apiKey: document.getElementById('prof-api-key').value.trim()
  };
  localStorage.setItem('cs_profile', JSON.stringify(profileData));
  loadProfile();
  alert('Profil & pengaturan AI berhasil disimpan!');
});

// ==================== 1. CAMPUSHUB (TO-DO, IPK, CATATAN) ====================
let todos = JSON.parse(localStorage.getItem('cs_todos')) || [
  { id: 1, title: 'Laporan Praktikum Basis Data', date: '2026-12-12', priority: 'Tinggi', est: '2 jam', done: false }
];

document.getElementById('todo-form').addEventListener('submit', (e) => {
  e.preventDefault();
  todos.push({
    id: Date.now(),
    title: document.getElementById('todo-title').value,
    date: document.getElementById('todo-date').value,
    priority: document.getElementById('todo-priority').value,
    est: document.getElementById('todo-est').value || '1 jam',
    done: false
  });
  localStorage.setItem('cs_todos', JSON.stringify(todos));
  e.target.reset();
  renderTodos();
});

function renderTodos() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(item => {
    const badgeClass = item.priority === 'Tinggi' ? 'badge-high' : item.priority === 'Sedang' ? 'badge-mid' : 'badge-low';
    const li = document.createElement('li');
    li.innerHTML = `
      <div style="text-decoration: ${item.done ? 'line-through' : 'none'}; opacity: ${item.done ? 0.6 : 1}">
        <strong>${item.title}</strong>
        <div class="helper-text">📅 ${item.date} • ⏱️ ${item.est}</div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <span class="badge ${badgeClass}">${item.priority}</span>
        <button onclick="toggleTodo(${item.id})" class="btn-secondary btn-sm">✓</button>
        <button onclick="deleteTodo(${item.id})" class="btn-secondary btn-sm">✕</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function toggleTodo(id) {
  todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
  localStorage.setItem('cs_todos', JSON.stringify(todos));
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  localStorage.setItem('cs_todos', JSON.stringify(todos));
  renderTodos();
}

// Kalkulator IPK & Target UAS
let courses = [];
function addCourse() {
  const name = document.getElementById('mk-name').value;
  const sks = parseInt(document.getElementById('mk-sks').value);
  const grade = parseFloat(document.getElementById('mk-grade').value);
  if (!name || !sks) return;

  courses.push({ name, sks, grade });
  document.getElementById('mk-name').value = '';
  document.getElementById('mk-sks').value = '';
  updateIPK();
}

function updateIPK() {
  const container = document.getElementById('course-list');
  container.innerHTML = courses.map(c => `<span class="badge badge-mid" style="margin:3px; display:inline-block;">${c.name} (${c.sks} SKS: ${c.grade})</span>`).join('');
  const totalSks = courses.reduce((acc, c) => acc + c.sks, 0);
  const totalPoints = courses.reduce((acc, c) => acc + (c.sks * c.grade), 0);
  document.getElementById('ipk-display').textContent = totalSks ? (totalPoints / totalSks).toFixed(2) : '0.00';
}

function calcTargetUAS() {
  const current = parseFloat(document.getElementById('current-score').value);
  const target = parseFloat(document.getElementById('target-final').value);
  if (isNaN(current) || isNaN(target)) return;
  // Asumsi bobot Tugas+UTS 60%, UAS 40%
  const needed = (target - (current * 0.6)) / 0.4;
  const resEl = document.getElementById('uas-target-result');
  if (needed > 100) {
    resEl.textContent = `Target terlalu tinggi, butuh nilai UAS ${needed.toFixed(1)} (maksimal 100).`;
  } else if (needed <= 0) {
    resEl.textContent = `Aman! Nilai kamu sudah melampaui target tanpa beban berat di UAS.`;
  } else {
    resEl.textContent = `Kamu butuh minimal nilai UAS sebesar ${needed.toFixed(1)} (asumsi bobot UAS 40%).`;
  }
}

// Catatan Materi
let notes = JSON.parse(localStorage.getItem('cs_notes')) || [
  { subject: 'Algoritma & Struktur Data', tag: '#UTS', link: '', content: 'Kompleksitas waktu Binary Search adalah O(log n) pada array terurut.' }
];

document.getElementById('note-form').addEventListener('submit', (e) => {
  e.preventDefault();
  notes.unshift({
    subject: document.getElementById('note-subject').value,
    tag: document.getElementById('note-tag').value || '#Catatan',
    link: document.getElementById('note-link').value,
    content: document.getElementById('note-content').value
  });
  localStorage.setItem('cs_notes', JSON.stringify(notes));
  e.target.reset();
  renderNotes();
});

function renderNotes() {
  const grid = document.getElementById('notes-grid');
  grid.innerHTML = notes.map(n => `
    <div class="note-card">
      <span class="badge badge-mid">${n.tag}</span>
      <h4 style="margin-top:6px;">${n.subject}</h4>
      <p>${n.content}</p>
      ${n.link ? `<a href="${n.link}" target="_blank" style="font-size:0.8rem; color:#ec4899;">🔗 Buka Referensi</a>` : ''}
    </div>
  `).join('');
}

// ==================== 2. STUDYBUDDY (POMODORO & FLASHCARD) ====================
let timerSeconds = 25 * 60;
let timerInterval = null;
let sessionsCompleted = 0;

function updateTimerDisplay() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
}

function setTimerMode(mins, btn) {
  pauseTimer();
  timerSeconds = mins * 60;
  updateTimerDisplay();
  document.querySelectorAll('.timer-modes .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      pauseTimer();
      sessionsCompleted++;
      document.getElementById('focus-sessions').textContent = sessionsCompleted;
      alert('🎉 Sesi fokus selesai! Waktunya istirahat sejenak.');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  timerSeconds = 25 * 60;
  updateTimerDisplay();
}

// Flashcards
let flashcards = JSON.parse(localStorage.getItem('cs_flashcards')) || [
  { q: 'Apa kepanjangan dari HTTP?', a: 'Hypertext Transfer Protocol' },
  { q: 'Sebutkan 4 pilar OOP!', a: 'Encapsulation, Abstraction, Inheritance, Polymorphism' }
];
let currentCardIdx = 0;
let showingAnswer = false;

document.getElementById('flashcard-form').addEventListener('submit', (e) => {
  e.preventDefault();
  flashcards.push({
    q: document.getElementById('fc-question').value,
    a: document.getElementById('fc-answer').value
  });
  localStorage.setItem('cs_flashcards', JSON.stringify(flashcards));
  currentCardIdx = flashcards.length - 1;
  showingAnswer = false;
  e.target.reset();
  renderFlashcard();
});

function renderFlashcard() {
  const textEl = document.getElementById('fc-text');
  const labelEl = document.getElementById('fc-side-label');
  const counterEl = document.getElementById('fc-counter');

  if (flashcards.length === 0) {
    textEl.textContent = 'Belum ada kartu. Tambahkan pertanyaan di atas!';
    counterEl.textContent = '0 / 0';
    return;
  }
  const card = flashcards[currentCardIdx];
  labelEl.textContent = showingAnswer ? 'JAWABAN (Klik untuk soal)' : 'PERTANYAAN (Klik untuk balik)';
  textEl.textContent = showingAnswer ? card.a : card.q;
  counterEl.textContent = `${currentCardIdx + 1} / ${flashcards.length}`;
}

function flipCard() {
  if (!flashcards.length) return;
  showingAnswer = !showingAnswer;
  renderFlashcard();
}

function nextCard() {
  if (!flashcards.length) return;
  currentCardIdx = (currentCardIdx + 1) % flashcards.length;
  showingAnswer = false;
  renderFlashcard();
}

function prevCard() {
  if (!flashcards.length) return;
  currentCardIdx = (currentCardIdx - 1 + flashcards.length) % flashcards.length;
  showingAnswer = false;
  renderFlashcard();
}

function randomQuiz() {
  if (!flashcards.length) return;
  currentCardIdx = Math.floor(Math.random() * flashcards.length);
  showingAnswer = false;
  renderFlashcard();
}

// ==================== 3. ORGEVENT & KELOMPOKKU ====================
let kanbanTasks = JSON.parse(localStorage.getItem('cs_kanban')) || [
  { id: 1, task: 'Desain Poster Open Recruitment', pic: 'Dina', deadline: '2026-12-15', status: 'doing' }
];

document.getElementById('kanban-form').addEventListener('submit', (e) => {
  e.preventDefault();
  kanbanTasks.push({
    id: Date.now(),
    task: document.getElementById('kb-task').value,
    pic: document.getElementById('kb-pic').value,
    deadline: document.getElementById('kb-deadline').value,
    status: 'todo'
  });
  localStorage.setItem('cs_kanban', JSON.stringify(kanbanTasks));
  e.target.reset();
  renderKanban();
});

function renderKanban() {
  ['todo', 'doing', 'done'].forEach(st => document.getElementById(`col-${st}`).innerHTML = '');
  kanbanTasks.forEach(item => {
    const card = document.createElement('div');
    card.className = 'kb-card';
    card.innerHTML = `
      <p>${item.task}</p>
      <div class="kb-meta">
        <span>👤 ${item.pic}</span>
        <span>📅 ${item.deadline}</span>
      </div>
      <div class="kb-actions">
        ${item.status !== 'todo' ? `<button onclick="moveKanban(${item.id}, 'todo')">To Do</button>` : ''}
        ${item.status !== 'doing' ? `<button onclick="moveKanban(${item.id}, 'doing')">Proses</button>` : ''}
        ${item.status !== 'done' ? `<button onclick="moveKanban(${item.id}, 'done')">Selesai</button>` : ''}
        <button onclick="deleteKanban(${item.id})" style="color:#dc2626;">Hapus</button>
      </div>
    `;
    document.getElementById(`col-${item.status}`).appendChild(card);
  });
}

function moveKanban(id, status) {
  kanbanTasks = kanbanTasks.map(k => k.id === id ? { ...k, status } : k);
  localStorage.setItem('cs_kanban', JSON.stringify(kanbanTasks));
  renderKanban();
}

function deleteKanban(id) {
  kanbanTasks = kanbanTasks.filter(k => k.id !== id);
  localStorage.setItem('cs_kanban', JSON.stringify(kanbanTasks));
  renderKanban();
}

// Repositori Tautan & Rapat
let repoLinks = JSON.parse(localStorage.getItem('cs_links')) || [];
document.getElementById('link-form').addEventListener('submit', (e) => {
  e.preventDefault();
  repoLinks.push({
    title: document.getElementById('link-title').value,
    url: document.getElementById('link-url').value
  });
  localStorage.setItem('cs_links', JSON.stringify(repoLinks));
  e.target.reset();
  renderLinks();
});

function renderLinks() {
  document.getElementById('repo-links').innerHTML = repoLinks.map(l => `
    <li>
      <span>🔗 ${l.title}</span>
      <a href="${l.url}" target="_blank" class="btn-secondary btn-sm">Buka</a>
    </li>
  `).join('');
}

let meetings = JSON.parse(localStorage.getItem('cs_meetings')) || [];
document.getElementById('meeting-form').addEventListener('submit', (e) => {
  e.preventDefault();
  meetings.unshift({
    agenda: document.getElementById('meet-agenda').value,
    attendees: document.getElementById('meet-attendees').value,
    date: new Date().toLocaleDateString('id-ID')
  });
  localStorage.setItem('cs_meetings', JSON.stringify(meetings));
  e.target.reset();
  renderMeetings();
});

function renderMeetings() {
  document.getElementById('meeting-list').innerHTML = meetings.map(m => `
    <li>
      <div>
        <strong>${m.agenda}</strong>
        <div class="helper-text">Hadir: ${m.attendees} (${m.date})</div>
      </div>
    </li>
  `).join('');
}

// ==================== 4. UTILITAS HARIAN MAHASISWA ====================
let expenses = JSON.parse(localStorage.getItem('cs_expenses')) || [];
document.getElementById('expense-form').addEventListener('submit', (e) => {
  e.preventDefault();
  expenses.unshift({
    desc: document.getElementById('exp-desc').value,
    amount: parseInt(document.getElementById('exp-amount').value)
  });
  localStorage.setItem('cs_expenses', JSON.stringify(expenses));
  e.target.reset();
  renderExpenses();
});

function renderExpenses() {
  document.getElementById('expense-list').innerHTML = expenses.map(ex => `
    <li><span>${ex.desc}</span><strong>Rp ${ex.amount.toLocaleString('id-ID')}</strong></li>
  `).join('');
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  document.getElementById('total-expense').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function generateCitation() {
  const author = document.getElementById('cite-author').value || 'Penulis';
  const year = document.getElementById('cite-year').value || '2026';
  const title = document.getElementById('cite-title').value || 'Judul Karya';
  const source = document.getElementById('cite-source').value || 'Penerbit';
  document.getElementById('citation-output').innerHTML = `${author} (${year}). <em>${title}</em>. ${source}.`;
}

// ==================== 5. AI CHATBOT (GEMINI API) ====================
function toggleChat() {
  document.getElementById('ai-chat-widget').classList.toggle('hidden');
}

function sendQuickPrompt(text) {
  document.getElementById('chat-input').value = text;
  document.getElementById('chat-form').dispatchEvent(new Event('submit'));
}

document.getElementById('chat-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const userText = input.value.trim();
  if (!userText) return;

  appendMessage(userText, 'user');
  input.value = '';

  const profile = JSON.parse(localStorage.getItem('cs_profile')) || {};
  const apiKey = profile.apiKey;

  if (!apiKey) {
    appendMessage('⚠️ API Key belum diatur! Silakan masuk ke menu "Profil & API AI" di sidebar dan tempel Google Gemini API Key kamu agar aku bisa menjawab.', 'ai');
    return;
  }

  const loadingId = appendMessage('Sedang berpikir...', 'ai');

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Kamu adalah SphereAI, asisten belajar dan organisasi kampus yang ramah untuk mahasiswa bernama ${profile.name || 'Mahasiswa'} (${profile.major || 'Mahasiswa'}). Jawab dengan ringkas, jelas, dan membantu:\n\n${userText}`
          }]
        }]
      })
    });

    const data = await response.json();
    const msgEl = document.getElementById(loadingId);

    if (data.error) {
      msgEl.textContent = `❌ Error API: ${data.error.message}`;
    } else {
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak ada respons.';
      msgEl.textContent = reply;
    }
  } catch (err) {
    document.getElementById(loadingId).textContent = '❌ Gagal terhubung ke server AI. Periksa koneksi internet atau API Key kamu.';
  }
});

function appendMessage(text, sender) {
  const box = document.getElementById('chat-messages');
  const div = document.createElement('div');
  const id = 'msg-' + Date.now();
  div.id = id;
  div.className = `msg ${sender}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return id;
}