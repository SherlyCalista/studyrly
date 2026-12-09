<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CampusSphere — All-in-One Student Workspace</title>
  <!-- Google Fonts: Plus Jakarta Sans -->
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- Remix Icon untuk ikon modern -->
  <link href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Background Blobs Aesthetic -->
  <div class="bg-blob blob-blue"></div>
  <div class="bg-blob blob-pink"></div>

  <div class="app-container">
    <!-- SIDEBAR NAVIGASI -->
    <aside class="sidebar glass">
      <div class="brand">
        <div class="brand-icon"><i class="ri-sparkling-2-fill"></i></div>
        <span>CampusSphere</span>
      </div>

      <!-- Mini Profile Card -->
      <div class="mini-profile" onclick="switchTab('profile')">
        <img id="sidebar-avatar" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mahasiswa" alt="Avatar">
        <div class="mini-info">
          <h4 id="sidebar-name">Rani Putri</h4>
          <p id="sidebar-major">Informatika • Sem 4</p>
        </div>
        <i class="ri-settings-4-line"></i>
      </div>

      <nav class="nav-menu">
        <button class="nav-btn active" data-tab="campushub" onclick="switchTab('campushub')">
          <i class="ri-calendar-todo-line"></i> CampusHub
        </button>
        <button class="nav-btn" data-tab="studybuddy" onclick="switchTab('studybuddy')">
          <i class="ri-brain-line"></i> StudyBuddy
        </button>
        <button class="nav-btn" data-tab="orgevent" onclick="switchTab('orgevent')">
          <i class="ri-team-line"></i> OrgEvent & Tim
        </button>
        <button class="nav-btn" data-tab="dailytools" onclick="switchTab('dailytools')">
          <i class="ri-magic-line"></i> Utilitas Harian
        </button>
        <button class="nav-btn" data-tab="profile" onclick="switchTab('profile')">
          <i class="ri-user-smile-line"></i> Profil & API AI
        </button>
      </nav>

      <!-- Daily Streak Widget -->
      <div class="streak-box">
        <div class="streak-header">
          <span>🔥 Study Streak</span>
          <strong id="streak-count">5 Hari</strong>
        </div>
        <p>Pertahankan fokus belajarmu hari ini!</p>
      </div>
    </aside>

    <!-- KONTEN UTAMA -->
    <main class="main-content">
      <!-- Header Atas -->
      <header class="topbar glass">
        <div>
          <h2 id="page-title">CampusHub — Manajemen Kuliah</h2>
          <p id="current-date">Memuat tanggal...</p>
        </div>
        <div class="topbar-actions">
          <button class="btn-gradient" onclick="toggleChat()">
            <i class="ri-robot-2-line"></i> Tanya AI Assistant
          </button>
        </div>
      </header>

      <!-- ==================== 1. CAMPUSHUB ==================== -->
      <section id="tab-campushub" class="tab-section active">
        <div class="grid-2">
          <!-- To-Do & Deadline Terintegrasi -->
          <div class="card glass">
            <div class="card-header">
              <h3><i class="ri-task-line"></i> To-Do & Deadline Kuliah</h3>
            </div>
            <form id="todo-form" class="inline-form">
              <input type="text" id="todo-title" placeholder="Nama tugas / ujian..." required>
              <input type="date" id="todo-date" required>
              <select id="todo-priority">
                <option value="Tinggi">🔥 Tinggi</option>
                <option value="Sedang" selected>⚡ Sedang</option>
                <option value="Rendah">🌿 Rendah</option>
              </select>
              <input type="text" id="todo-est" placeholder="Est. (mis: 2 jam)" style="width: 110px;">
              <button type="submit" class="btn-primary"><i class="ri-add-line"></i></button>
            </form>
            <ul id="todo-list" class="item-list"></ul>
          </div>

          <!-- Kalkulator IPK & Target Nilai UAS -->
          <div class="card glass">
            <div class="card-header">
              <h3><i class="ri-calculator-line"></i> Kalkulator IPK & Target Nilai</h3>
            </div>
            <div class="ipk-box">
              <div class="form-row">
                <input type="text" id="mk-name" placeholder="Nama Mata Kuliah">
                <input type="number" id="mk-sks" placeholder="SKS" min="1" max="6" style="width: 75px;">
                <select id="mk-grade">
                  <option value="4.0">A (4.0)</option>
                  <option value="3.5">AB (3.5)</option>
                  <option value="3.0">B (3.0)</option>
                  <option value="2.5">BC (2.5)</option>
                  <option value="2.0">C (2.0)</option>
                </select>
                <button onclick="addCourse()" class="btn-primary">Tambah</button>
              </div>
              <div id="course-list" class="mini-list"></div>
              <div class="ipk-result">
                <span>Estimasi IP Semester:</span>
                <strong id="ipk-display">0.00</strong>
              </div>
              <hr class="divider">
              <h4>🎯 Simulasi Target UAS</h4>
              <div class="form-row" style="margin-top: 8px;">
                <input type="number" id="current-score" placeholder="Nilai Tugas+UTS (0-100)">
                <input type="number" id="target-final" placeholder="Target Akhir (mis: 85)">
                <button onclick="calcTargetUAS()" class="btn-secondary">Hitung</button>
              </div>
              <p id="uas-target-result" class="helper-text"></p>
            </div>
          </div>
        </div>

        <!-- Catatan & Ringkasan Materi -->
        <div class="card glass" style="margin-top: 20px;">
          <div class="card-header">
            <h3><i class="ri-sticky-note-line"></i> Catatan & Ringkasan Materi</h3>
          </div>
          <form id="note-form" class="form-row">
            <input type="text" id="note-subject" placeholder="Mata Kuliah" required>
            <input type="text" id="note-tag" placeholder="#Tag (mis: #UTS)" style="width: 140px;">
            <input type="url" id="note-link" placeholder="Link Referensi / GDrive (opsional)">
            <input type="text" id="note-content" placeholder="Ringkasan singkat materi..." required>
            <button type="submit" class="btn-primary">Simpan Catatan</button>
          </form>
          <div id="notes-grid" class="notes-grid"></div>
        </div>
      </section>

      <!-- ==================== 2. STUDYBUDDY ==================== -->
      <section id="tab-studybuddy" class="tab-section">
        <div class="grid-2">
          <!-- Pomodoro Focus Timer -->
          <div class="card glass center-card">
            <h3><i class="ri-timer-flash-line"></i> Focus Timer (Pomodoro)</h3>
            <div class="timer-modes">
              <button class="chip active" onclick="setTimerMode(25, this)">Fokus (25m)</button>
              <button class="chip" onclick="setTimerMode(5, this)">Istirahat (5m)</button>
              <button class="chip" onclick="setTimerMode(45, this)">Deep Work (45m)</button>
            </div>
            <div class="timer-circle">
              <span id="timer-display">25:00</span>
            </div>
            <div class="form-row" style="justify-content: center; margin-bottom: 12px;">
              <input type="text" id="study-subject-input" placeholder="Sedang belajar matkul apa?" style="max-width: 240px;">
            </div>
            <div class="timer-controls">
              <button onclick="startTimer()" class="btn-gradient"><i class="ri-play-fill"></i> Mulai</button>
              <button onclick="pauseTimer()" class="btn-secondary"><i class="ri-pause-fill"></i> Jeda</button>
              <button onclick="resetTimer()" class="btn-secondary"><i class="ri-refresh-line"></i> Reset</button>
            </div>
            <p class="helper-text" style="margin-top: 12px;">Total Sesi Fokus Selesai: <strong id="focus-sessions">0</strong> sesi</p>
          </div>

          <!-- Flashcard & Mode Ujian Singkat -->
          <div class="card glass">
            <div class="card-header">
              <h3><i class="ri-stack-line"></i> Bank Soal & Flashcard</h3>
              <button onclick="randomQuiz()" class="btn-gradient btn-sm"><i class="ri-shuffle-line"></i> Mode Kuis Acak</button>
            </div>
            <form id="flashcard-form" class="form-row">
              <input type="text" id="fc-question" placeholder="Pertanyaan / Istilah..." required>
              <input type="text" id="fc-answer" placeholder="Jawaban / Penjelasan..." required>
              <button type="submit" class="btn-primary">Buat Kartu</button>
            </form>

            <!-- Area Preview / Flip Flashcard -->
            <div id="flashcard-viewer" class="flashcard-box" onclick="flipCard()">
              <span class="fc-badge" id="fc-side-label">PERTANYAAN (Klik untuk balik)</span>
              <p id="fc-text">Belum ada kartu. Tambahkan pertanyaan di atas!</p>
            </div>
            <div class="fc-nav">
              <button onclick="prevCard()" class="btn-secondary"><i class="ri-arrow-left-s-line"></i> Sebelumnya</button>
              <span id="fc-counter">0 / 0</span>
              <button onclick="nextCard()" class="btn-secondary">Berikutnya <i class="ri-arrow-right-s-line"></i></button>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== 3. ORGEVENT & KELOMPOKKU ==================== -->
      <section id="tab-orgevent" class="tab-section">
        <!-- Tambah Task Kelompok -->
        <div class="card glass" style="margin-bottom: 20px;">
          <div class="card-header">
            <h3><i class="ri-kanban-view"></i> Papan Progres Kelompok & Kepanitiaan</h3>
          </div>
          <form id="kanban-form" class="form-row">
            <input type="text" id="kb-task" placeholder="Nama tugas tim / proker..." required>
            <input type="text" id="kb-pic" placeholder="PIC / Anggota (mis: Budi)" required style="width: 160px;">
            <input type="date" id="kb-deadline" required>
            <button type="submit" class="btn-primary">Tambah Task Tim</button>
          </form>

          <!-- 3 Kolom Kanban -->
          <div class="kanban-board">
            <div class="kanban-col">
              <h4>📌 To Do</h4>
              <div id="col-todo" class="kanban-list"></div>
            </div>
            <div class="kanban-col">
              <h4>⏳ Sedang Dikerjakan</h4>
              <div id="col-doing" class="kanban-list"></div>
            </div>
            <div class="kanban-col">
              <h4>✅ Selesai</h4>
              <div id="col-done" class="kanban-list"></div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <!-- Repositori Tautan Penting -->
          <div class="card glass">
            <h3><i class="ri-links-line"></i> Repositori Tautan Penting</h3>
            <form id="link-form" class="form-row" style="margin-top: 12px;">
              <input type="text" id="link-title" placeholder="Judul (mis: GDrive Proposal)" required>
              <input type="url" id="link-url" placeholder="https://..." required>
              <button type="submit" class="btn-primary">Simpan</button>
            </form>
            <ul id="repo-links" class="item-list"></ul>
          </div>

          <!-- Jadwal Rapat & Absensi -->
          <div class="card glass">
            <h3><i class="ri-user-follow-line"></i> Jadwal Rapat & Log Absensi</h3>
            <form id="meeting-form" class="form-row" style="margin-top: 12px;">
              <input type="text" id="meet-agenda" placeholder="Agenda rapat..." required>
              <input type="text" id="meet-attendees" placeholder="Hadir: Andi, Siska, ..." required>
              <button type="submit" class="btn-primary">Catat</button>
            </form>
            <ul id="meeting-list" class="item-list"></ul>
          </div>
        </div>
      </section>

      <!-- ==================== 4. UTILITAS HARIAN MAHASISWA ==================== -->
      <section id="tab-dailytools" class="tab-section">
        <div class="grid-2">
          <!-- Tracker Uang Saku Harian -->
          <div class="card glass">
            <h3><i class="ri-wallet-3-line"></i> Tracker Uang Saku Mahasiswa</h3>
            <p class="helper-text">Catat pengeluaran kopi, makan, atau print tugas harian.</p>
            <form id="expense-form" class="form-row" style="margin-top: 12px;">
              <input type="text" id="exp-desc" placeholder="Keperluan (mis: Kopi & Fotokopi)" required>
              <input type="number" id="exp-amount" placeholder="Nominal (Rp)" required>
              <button type="submit" class="btn-primary">Catat</button>
            </form>
            <ul id="expense-list" class="item-list"></ul>
            <div class="ipk-result">
              <span>Total Pengeluaran Tercatat:</span>
              <strong id="total-expense">Rp 0</strong>
            </div>
          </div>

          <!-- Generator Sitasi Daftar Pustaka Otomatis -->
          <div class="card glass">
            <h3><i class="ri-book-mark-line"></i> Generator Sitasi Cepat (APA 7th)</h3>
            <p class="helper-text">Bantu susun daftar pustaka makalah/skripsi dalam hitungan detik.</p>
            <div class="stack-form" style="margin-top: 12px;">
              <input type="text" id="cite-author" placeholder="Nama Penulis (mis: Pratama, A.)">
              <input type="number" id="cite-year" placeholder="Tahun Terbit (mis: 2025)">
              <input type="text" id="cite-title" placeholder="Judul Buku / Artikel Jurnal">
              <input type="text" id="cite-source" placeholder="Penerbit / Nama Jurnal">
              <button onclick="generateCitation()" class="btn-gradient">Buat Sitasi APA</button>
            </div>
            <div id="citation-output" class="citation-box">Hasil sitasi akan muncul di sini...</div>
          </div>
        </div>
      </section>

      <!-- ==================== 5. PROFIL & PENGATURAN AI ==================== -->
      <section id="tab-profile" class="tab-section">
        <div class="card glass" style="max-width: 650px;">
          <h3><i class="ri-user-settings-line"></i> Profil Mahasiswa & Koneksi AI</h3>
          <form id="profile-form" class="stack-form" style="margin-top: 16px;">
            <label>Nama Lengkap</label>
            <input type="text" id="prof-name" value="Rani Putri" required>

            <label>Jurusan & Semester</label>
            <input type="text" id="prof-major" value="Informatika • Sem 4" required>

            <label>Target IPK Lulus</label>
            <input type="text" id="prof-target-ipk" value="3.85">

            <label>Seed Avatar Karakter (Ketik kata apa saja untuk ganti avatar)</label>
            <input type="text" id="prof-avatar-seed" value="Mahasiswa">

            <hr class="divider">
            <label>🔑 Google Gemini API Key (Untuk Fitur AI Chatbot)</label>
            <input type="password" id="prof-api-key" placeholder="Tempel AIzaSy... di sini">
            <p class="helper-text">Dapatkan API key gratis di <strong>aistudio.google.com</strong>. Key disimpan lokal di browser-mu.</p>

            <button type="submit" class="btn-gradient">Simpan Profil & Pengaturan</button>
          </form>
        </div>
      </section>
    </main>
  </div>

  <!-- FLOATING AI CHATBOT WIDGET -->
  <div id="ai-chat-widget" class="chat-widget glass hidden">
    <div class="chat-header">
      <div class="chat-title">
        <i class="ri-sparkling-fill"></i>
        <div>
          <h4>SphereAI Buddy</h4>
          <span>Asisten Belajar & Organisasi</span>
        </div>
      </div>
      <button onclick="toggleChat()" class="close-chat"><i class="ri-close-line"></i></button>
    </div>

    <div id="chat-messages" class="chat-messages">
      <div class="msg ai">
        Halo! 👋 Aku <strong>SphereAI</strong>. Aku siap bantu merangkum materi kuliah, bikin ide proker panitia, atau susun jadwal belajarmu. Mau bahas apa hari ini?
      </div>
    </div>

    <!-- Quick Prompt Chips -->
    <div class="quick-prompts">
      <button onclick="sendQuickPrompt('Buatkan jadwal belajar 2 jam malam ini untuk persiapan UTS')">📅 Jadwal UTS</button>
      <button onclick="sendQuickPrompt('Buatkan 3 ide tema acara kampus yang kreatif dan kekinian')">🎉 Ide Acara</button>
      <button onclick="sendQuickPrompt('Jelaskan konsep Pomodoro dan cara melawan rasa malas kuliah')">🧠 Tips Fokus</button>
    </div>

    <form id="chat-form" class="chat-input-area">
      <input type="text" id="chat-input" placeholder="Tanya apa saja..." required autocomplete="off">
      <button type="submit" class="btn-gradient"><i class="ri-send-plane-fill"></i></button>
    </form>
  </div>

  <script src="script.js"></script>
</body>
</html>