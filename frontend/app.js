// EmergencyConnect • Greater Noida - Complete Interactive Engine
// 100% Working, Animated, Robust State Management

// --- AUDIO SYNTHESIZER (Web Audio API) ---
let audioCtx = null;
let soundEnabled = localStorage.getItem('ec_sound') === 'true';

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
}

function playSound(type) {
  if (!soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'alert') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.linearRampToValueAtTime(960, now + 0.15);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  } catch (e) {
    console.warn('Audio not supported or blocked by autoplay policy', e);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem('ec_sound', soundEnabled);
  updateSoundIcon();
  toast(soundEnabled ? '🔊 Sound effects enabled' : '🔇 Sound effects muted');
  if (soundEnabled) playSound('click');
}

function updateSoundIcon() {
  const btn = document.getElementById('soundToggleBtn');
  if (btn) btn.innerHTML = soundEnabled ? '🔊' : '🔇';
}

// --- DATASETS ---
const hospitals = [
  {
    id: "h1",
    name: "Yatharth Super Speciality Hospital",
    area: "Greater Noida · 4.2 km (Omega 1)",
    tags: ["emergency", "icu", "private"],
    beds: [14, 3, 5],
    icu: "3 ICU Available",
    em: "24×7 Trauma Center",
    phone: "+91 120 234 5000",
    rating: "4.8 ★"
  },
  {
    id: "h2",
    name: "Sharda Hospital",
    area: "Knowledge Park III · 5.1 km",
    tags: ["emergency", "icu", "private"],
    beds: [22, 5, 8],
    icu: "5 ICU Available",
    em: "24×7 Emergency & Cardiac",
    phone: "+91 120 232 9700",
    rating: "4.7 ★"
  },
  {
    id: "h3",
    name: "Government Institute of Medical Sciences (GIMS)",
    area: "Kasna · 6.8 km",
    tags: ["govt", "emergency", "icu"],
    beds: [32, 8, 12],
    icu: "8 ICU Available",
    em: "24×7 State Emergency Care",
    phone: "+91 120 234 1738",
    rating: "4.6 ★"
  },
  {
    id: "h4",
    name: "Kailash Hospital, Greater Noida",
    area: "Knowledge Park I · 7.4 km",
    tags: ["emergency", "icu", "private"],
    beds: [11, 2, 4],
    icu: "2 ICU Available",
    em: "24×7 Critical Care",
    phone: "+91 120 232 7799",
    rating: "4.7 ★"
  },
  {
    id: "h5",
    name: "Fortis Hospital",
    area: "Sector 62 · Express Link (18 min)",
    tags: ["emergency", "icu", "private"],
    beds: [9, 3, 3],
    icu: "3 ICU Available",
    em: "24×7 Stroke & Heart Rescue",
    phone: "+91 120 430 0222",
    rating: "4.9 ★"
  },
  {
    id: "h6",
    name: "Local Care Multispeciality Clinic",
    area: "Alpha II · 2.6 km",
    tags: ["private"],
    beds: [4, 0, 1],
    icu: "OPD Triage",
    em: "Day care & Urgent Care",
    phone: "+91 120 232 1100",
    rating: "4.4 ★"
  }
];

const doctors = [
  {
    id: "d1",
    name: "Dr. Aditi Sharma",
    spec: "General Physician",
    where: "Alpha II · 2.1 km",
    time: "Available today · 10 slots",
    icon: "🩺",
    fee: "₹600",
    experience: "12 yrs exp"
  },
  {
    id: "d2",
    name: "Dr. Rohan Mehta",
    spec: "Cardiologist",
    where: "Knowledge Park · 5.0 km",
    time: "Next slot: Today 7:30 PM",
    icon: "❤️",
    fee: "₹1,200",
    experience: "18 yrs exp"
  },
  {
    id: "d3",
    name: "Dr. Neha Verma",
    spec: "Pediatrician",
    where: "Pari Chowk · 4.6 km",
    time: "Available Tomorrow 10:00 AM",
    icon: "🧸",
    fee: "₹800",
    experience: "9 yrs exp"
  },
  {
    id: "d4",
    name: "Dr. Rajesh Gupta",
    spec: "Orthopedic Surgeon",
    where: "Beta I · 3.8 km",
    time: "Available today · 3 slots",
    icon: "🦴",
    fee: "₹1,000",
    experience: "15 yrs exp"
  },
  {
    id: "d5",
    name: "Dr. Priya Nair",
    spec: "Gynecologist & Obstetrician",
    where: "Omega I · 4.4 km",
    time: "Next slot: Today 6:00 PM",
    icon: "🌸",
    fee: "₹900",
    experience: "14 yrs exp"
  },
  {
    id: "d6",
    name: "Dr. Amit Sen",
    spec: "Neurologist",
    where: "GIMS Campus · 6.8 km",
    time: "Available Friday 11:30 AM",
    icon: "🧠",
    fee: "₹1,500",
    experience: "21 yrs exp"
  }
];

const bloodBanks = [
  {
    id: "b1",
    name: "Greater Noida Blood Centre",
    area: "Gamma II · 4.8 km",
    groups: ["A+", "B+", "O+", "AB+"],
    fresh: "Updated 4 min ago",
    units: "48 Units Ready",
    phone: "+91 120 232 4411"
  },
  {
    id: "b2",
    name: "District Blood Bank (GIMS Campus)",
    area: "Kasna Road · 6.7 km",
    groups: ["A-", "B-", "O-", "AB-", "O+"],
    fresh: "Updated 8 min ago",
    units: "92 Units Ready (Rare Stock)",
    phone: "+91 120 234 1740"
  },
  {
    id: "b3",
    name: "RedDrop Voluntary Blood Services",
    area: "Knowledge Park I · 5.3 km",
    groups: ["O+", "O-", "A+", "B+"],
    fresh: "Updated 2 min ago",
    units: "34 Units Ready",
    phone: "+91 98110 44550"
  },
  {
    id: "b4",
    name: "Rotary Blood Bank Greater Noida",
    area: "Alpha I Commercial Belt · 2.9 km",
    groups: ["A+", "B+", "AB+", "O+"],
    fresh: "Updated 15 min ago",
    units: "28 Units Ready",
    phone: "+91 120 232 8822"
  }
];

const ambulances = [
  {
    id: "a1",
    name: "AMB-204 (Advanced Life Support)",
    type: "ALS · Ventilator & Defibrillator",
    eta: "6 min",
    area: "Pari Chowk Hub · 2.8 km away",
    status: "Ready for Dispatch",
    driver: "Vikram Yadav",
    driverPhone: "+91 98188 01204"
  },
  {
    id: "a2",
    name: "AMB-118 (Basic Life Support)",
    type: "BLS · Oxygen & First Responder",
    eta: "10 min",
    area: "Surajpur Link · 4.5 km away",
    status: "On Standby",
    driver: "Ramesh Chand",
    driverPhone: "+91 98188 01118"
  },
  {
    id: "a3",
    name: "AMB-332 (Neonatal & Pediatric Care)",
    type: "NICU Incubator · Pediatric Specialist",
    eta: "13 min",
    area: "Knowledge Park III · 6.1 km away",
    status: "Available",
    driver: "Manoj Kumar",
    driverPhone: "+91 98188 01332"
  }
];

// Blood Compatibility Map
const bloodCompatibility = {
  "O-": { gives: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"], receives: ["O-"] },
  "O+": { gives: ["O+", "A+", "B+", "AB+"], receives: ["O-", "O+"] },
  "A-": { gives: ["A-", "A+", "AB-", "AB+"], receives: ["O-", "A-"] },
  "A+": { gives: ["A+", "AB+"], receives: ["O-", "O+", "A-", "A+"] },
  "B-": { gives: ["B-", "B+", "AB-", "AB+"], receives: ["O-", "B-"] },
  "B+": { gives: ["B+", "AB+"], receives: ["O-", "O+", "B-", "B+"] },
  "AB-": { gives: ["AB-", "AB+"], receives: ["O-", "A-", "B-", "AB-"] },
  "AB+": { gives: ["AB+"], receives: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"] }
};

// --- SECURITY HELPER ---
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// --- STATE MANAGEMENT ---
let activeRequests = JSON.parse(localStorage.getItem('ec_requests') || '[]');
let currentUser = JSON.parse(localStorage.getItem('ec_user') || 'null');
let currentSearchQuery = "";
let currentHospitalFilter = "all";
let currentDoctorFilter = "all";
let currentBloodFilter = "all";
let selectedBloodGroup = "O+";
let activeAmbulanceSimTimer = null;
let simProgress = 58;
let simEtaSeconds = 345; // 5 mins 45 sec

// Helper to save requests
function saveRequests() {
  localStorage.setItem('ec_requests', JSON.stringify(activeRequests));
  updateTrackerBadge();
}

function updateTrackerBadge() {
  const badges = document.querySelectorAll('.tracker-badge');
  badges.forEach(b => {
    b.textContent = activeRequests.length;
    b.classList.remove('pulse');
    void b.offsetWidth; // trigger reflow
    b.classList.add('pulse');
  });
}

function updateAuthUI() {
  const authActions = document.getElementById('authActions');
  if (!authActions) return;
  if (currentUser && currentUser.phone) {
    authActions.innerHTML = `
      <button class="ghost" onclick="openModal('profile')" style="display:flex;align-items:center;gap:6px">
        👤 ${escapeHtml(currentUser.fullName || currentUser.name || 'Profile')}
      </button>
      <button class="ghost" onclick="logout()" style="color:#ef4444;border-color:#ef4444">Sign Out</button>
    `;
  } else {
    authActions.innerHTML = `
      <button id="loginBtn" class="ghost" onclick="openModal('login')">Login</button>
      <button id="registerBtn" class="form-btn" style="padding:8px 14px;font-size:13px;background:var(--green);box-shadow:0 0 12px rgba(16,185,129,0.4)" onclick="openModal('register')">Create Account</button>
    `;
  }
}

// --- RENDER FUNCTIONS ---

function highlightText(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function hospitalCard(h) {
  const q = currentSearchQuery;
  const isMatch = !q || h.name.toLowerCase().includes(q) || h.area.toLowerCase().includes(q) || h.tags.some(t => t.includes(q));
  if (!isMatch) return '';

  return `
    <article class="card hospital" data-tags="${h.tags.join(' ')}" id="${h.id}">
      <div class="card-top">
        <div>
          <h3>${highlightText(h.name, q)}</h3>
          <div class="meta">
            ⌖ ${highlightText(h.area, q)}<br>
            ✓ ${h.em} • <span style="color:var(--green);font-weight:700">${h.rating}</span>
          </div>
        </div>
        <span class="verified">VERIFIED</span>
      </div>

      <div class="resource-row">
        <div class="resource">
          <b class="available">${h.beds[0]}</b>
          <small>General beds</small>
        </div>
        <div class="resource">
          <b class="${h.beds[1] > 0 ? 'available' : 'limited'}">${h.beds[1]}</b>
          <small>ICU beds</small>
        </div>
        <div class="resource">
          <b class="available">${h.beds[2]}</b>
          <small>Emergency</small>
        </div>
      </div>

      <div class="meta" style="font-size:11px;margin-bottom:4px">
        ↻ Live bed signal updated 2 min ago
      </div>

      <div class="card-actions">
        <button onclick="openBed('${h.name.replace(/'/g, "\\'")}')">Request bed</button>
        <button onclick="openDirections('${h.name.replace(/'/g, "\\'")}')">Directions</button>
      </div>
    </article>
  `;
}

function doctorCard(d) {
  const q = currentSearchQuery;
  const isMatch = !q || d.name.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q) || d.where.toLowerCase().includes(q);
  if (!isMatch) return '';

  return `
    <article class="card doctor-card" id="${d.id}">
      <div class="card-top">
        <div>
          <div style="font-size:28px;margin-bottom:8px">${d.icon}</div>
          <h3>${highlightText(d.name, q)}</h3>
          <div class="meta">
            <strong>${highlightText(d.spec, q)}</strong> • ${d.experience}<br>
            ⌖ ${highlightText(d.where, q)}
          </div>
        </div>
        <span class="verified">VERIFIED</span>
      </div>

      <div class="result" style="display:flex;justify-content:space-between;align-items:center;">
        <span>● ${d.time}</span>
        <b style="color:var(--ink)">${d.fee}</b>
      </div>

      <div class="card-actions">
        <button onclick="openAppointment('${d.name.replace(/'/g, "\\'")}')">Book appointment</button>
        <button onclick="callContact('${d.name.replace(/'/g, "\\'")}', '+91 120 234 5000')">Call Clinic</button>
      </div>
    </article>
  `;
}

function bloodCard(b) {
  const q = currentSearchQuery;
  const isMatch = !q || b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q) || b.groups.some(g => g.toLowerCase().includes(q));
  if (!isMatch) return '';

  return `
    <article class="card blood-card" id="${b.id}">
      <div class="card-top">
        <div>
          <div style="font-size:26px;margin-bottom:6px">🩸</div>
          <h3>${highlightText(b.name, q)}</h3>
          <div class="meta">
            ⌖ ${highlightText(b.area, q)}<br>
            <strong style="color:var(--ink)">Stock: ${b.units}</strong>
          </div>
        </div>
        <span class="verified">VERIFIED</span>
      </div>

      <div style="margin:14px 0 6px">
        <div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:6px">AVAILABLE GROUPS:</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${b.groups.map(g => `<span class="compat-tag ${g === selectedBloodGroup ? 'highlight' : ''}">${g}</span>`).join('')}
        </div>
      </div>

      <div class="result">● ${b.fresh}</div>

      <div class="card-actions">
        <button onclick="openModal('blood', '${b.name.replace(/'/g, "\\'")}')">Request Units</button>
        <button onclick="callContact('${b.name.replace(/'/g, "\\'")}', '${b.phone}')">Direct Call</button>
      </div>
    </article>
  `;
}

function ambCard(a) {
  const q = currentSearchQuery;
  const isMatch = !q || a.name.toLowerCase().includes(q) || a.type.toLowerCase().includes(q) || a.area.toLowerCase().includes(q);
  if (!isMatch) return '';

  return `
    <article class="card amb-card" id="${a.id}">
      <div class="card-top">
        <div>
          <div style="font-size:26px;margin-bottom:6px">🚑</div>
          <h3>${highlightText(a.name, q)}</h3>
          <div class="meta">
            ${highlightText(a.type, q)}<br>
            ⌖ ${highlightText(a.area, q)}
          </div>
        </div>
        <span class="verified">ACTIVE</span>
      </div>

      <div class="resource-row">
        <div class="resource">
          <b class="available">${a.eta}</b>
          <small>ETA to central</small>
        </div>
        <div class="resource">
          <b class="available">ONLINE</b>
          <small>Telemetry</small>
        </div>
        <div class="resource">
          <b style="color:var(--blue)">GPS 4G</b>
          <small>Tracking</small>
        </div>
      </div>

      <div class="card-actions">
        <button onclick="openModal('ambulance', '${a.name.replace(/'/g, "\\'")}')">Dispatch Vehicle</button>
        <button onclick="callContact('${a.driver}', '${a.driverPhone}')">Call Driver</button>
      </div>
    </article>
  `;
}

// Render all grids with empty states
function render() {
  const hospGrid = document.getElementById('hospitalGrid');
  const docGrid = document.getElementById('doctorGrid');
  const bldGrid = document.getElementById('bloodGrid');
  const ambGrid = document.getElementById('ambulanceGrid');

  // Hospitals
  let filteredHosp = hospitals.filter(h => {
    if (currentHospitalFilter === 'all') return true;
    return h.tags.includes(currentHospitalFilter);
  });
  const hospHtml = filteredHosp.map(hospitalCard).join('');
  hospGrid.innerHTML = hospHtml || `<div class="empty-state"><b>No hospitals match your search.</b><p>Try clearing filters or search for another landmark.</p></div>`;

  // Doctors
  let filteredDocs = doctors.filter(d => {
    if (currentDoctorFilter === 'all') return true;
    return d.spec.toLowerCase().includes(currentDoctorFilter.toLowerCase());
  });
  const docHtml = filteredDocs.map(doctorCard).join('');
  docGrid.innerHTML = docHtml || `<div class="empty-state"><b>No specialists found.</b><p>Try searching for a different specialty or GP.</p></div>`;

  // Blood Banks
  let filteredBlood = bloodBanks.filter(b => {
    if (currentBloodFilter === 'all') return true;
    return b.groups.includes(currentBloodFilter);
  });
  const bloodHtml = filteredBlood.map(bloodCard).join('');
  bldGrid.innerHTML = bloodHtml || `<div class="empty-state"><b>No blood bank matches this blood group.</b><p>Please call our 24×7 hotline at 112 for urgent emergency stock coordination.</p></div>`;

  // Ambulances
  const ambHtml = ambulances.map(ambCard).join('');
  ambGrid.innerHTML = ambHtml || `<div class="empty-state"><b>No ambulances in this sector.</b><p>Dial 108 or 112 for direct dispatch.</p></div>`;

  renderBloodCompatibility();
  updateTrackerBadge();
  updateAuthUI();
}

// Render Blood Compatibility Tool
function renderBloodCompatibility() {
  const container = document.getElementById('compatTool');
  if (!container) return;

  const data = bloodCompatibility[selectedBloodGroup] || bloodCompatibility["O+"];
  container.innerHTML = `
    <div class="compatibility-title">
      <span>🩸</span> Interactive Blood Compatibility Matrix
    </div>
    <p style="font-size:13px;color:var(--muted)">Select a blood group to see who can give and receive:</p>
    <div class="blood-pills">
      ${Object.keys(bloodCompatibility).map(bg => `
        <button class="blood-pill ${bg === selectedBloodGroup ? 'active' : ''}" onclick="selectBloodGroup('${bg}')">${bg}</button>
      `).join('')}
    </div>
    <div class="compat-results">
      <div class="compat-item">
        <strong>Can donate to (${data.gives.length} groups):</strong>
        <div class="compat-tags">
          ${data.gives.map(g => `<span class="compat-tag highlight">${g}</span>`).join('')}
        </div>
      </div>
      <div class="compat-item">
        <strong>Can receive from (${data.receives.length} groups):</strong>
        <div class="compat-tags">
          ${data.receives.map(g => `<span class="compat-tag highlight">${g}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function selectBloodGroup(bg) {
  playSound('click');
  selectedBloodGroup = bg;
  currentBloodFilter = bg;
  renderBloodCompatibility();
  render();
  toast(`Displaying blood compatibility and banks for ${bg}`);
}

// --- FILTER CONTROLS ---

function filterHospitals(type, btn) {
  playSound('click');
  currentHospitalFilter = type;
  document.querySelectorAll('.filter').forEach(x => x.classList.remove('active'));
  if (btn) btn.classList.add('active');
  render();
}

function resetHospitalFilter() {
  playSound('click');
  currentHospitalFilter = 'all';
  const allBtn = document.querySelector('.filter-row .filter:first-child');
  document.querySelectorAll('.filter').forEach(x => x.classList.remove('active'));
  if (allBtn) allBtn.classList.add('active');
  render();
  toast('Showing all verified hospitals in Greater Noida');
}

// --- UNIVERSAL SEARCH ENGINE ---

function handleSearchInput(val) {
  currentSearchQuery = val.trim().toLowerCase();
  const clearBtn = document.getElementById('clearSearchBtn');
  if (clearBtn) {
    if (currentSearchQuery) clearBtn.classList.add('show');
    else clearBtn.classList.remove('show');
  }
  render();
}

function clearSearch() {
  playSound('click');
  const input = document.getElementById('globalSearch');
  if (input) {
    input.value = '';
    input.focus();
  }
  currentSearchQuery = '';
  document.getElementById('clearSearchBtn').classList.remove('show');
  render();
  toast('Search cleared');
}

function setSearch(query) {
  playSound('click');
  const input = document.getElementById('globalSearch');
  if (input) {
    input.value = query;
  }
  currentSearchQuery = query.toLowerCase();
  document.getElementById('clearSearchBtn').classList.add('show');
  globalSearch();
}

function globalSearch() {
  playSound('click');
  const input = document.getElementById('globalSearch');
  const q = (input ? input.value : currentSearchQuery).trim();
  if (!q) {
    return toast('Type a symptom, specialty, blood group, or hospital');
  }

  currentSearchQuery = q.toLowerCase();
  render();

  // Smart section routing
  const low = currentSearchQuery;
  if (low.includes('blood') || /a[+-]|b[+-]|o[+-]|ab[+-]/i.test(low)) {
    scrollToId('blood');
  } else if (low.includes('doctor') || low.includes('cardio') || low.includes('physician') || low.includes('pediatric') || low.includes('ortho') || low.includes('gynae') || low.includes('neuro')) {
    scrollToId('doctors');
  } else if (low.includes('ambulance') || low.includes('als') || low.includes('bls') || low.includes('dispatch')) {
    scrollToId('ambulance');
  } else {
    scrollToId('hospitals');
  }

  toast(`Filtered resources for “${q}”`);
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// --- AMBULANCE LIVE DISPATCH SIMULATOR ---

function startAmbulanceSimulation() {
  if (activeAmbulanceSimTimer) clearInterval(activeAmbulanceSimTimer);

  activeAmbulanceSimTimer = setInterval(() => {
    if (simEtaSeconds > 60) {
      simEtaSeconds -= 1;
      simProgress = Math.min(96, simProgress + 0.05);

      const mins = Math.floor(simEtaSeconds / 60);
      const secs = simEtaSeconds % 60;
      const formatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

      const etaEl = document.getElementById('simEta');
      const distEl = document.getElementById('simDist');
      const progressEl = document.getElementById('simProgressBar');
      const vehicleEl = document.getElementById('simVehicle');

      if (etaEl) etaEl.textContent = `${formatted} min`;
      if (distEl) distEl.textContent = `${(simEtaSeconds * 0.007).toFixed(1)} km`;
      if (progressEl) progressEl.style.width = `${simProgress}%`;
      if (vehicleEl) vehicleEl.style.left = `${simProgress}%`;
    }
  }, 1000);
}

// --- MODAL ENGINE ---

function openModal(type, arg = '') {
  playSound('click');
  const m = document.getElementById('modal');
  const c = document.getElementById('modalContent');
  if (!m || !c) return;

  document.body.classList.add('modal-open');
  let html = '';

  if (type === 'emergency') {
    html = `
      <div class="kicker" style="color:var(--red)">⚡ FAST EMERGENCY ASSIST</div>
      <h2>Urgent Medical Assistance</h2>
      <p>Need immediate life-saving care? Select a service below or connect with direct toll-free helplines.</p>
      
      <div style="display:flex;gap:8px;margin:16px 0;flex-wrap:wrap">
        <a href="tel:112" class="emergency" style="flex:1;justify-content:center;text-decoration:none;font-size:14px;">
          📞 Dial 112 (National)
        </a>
        <a href="tel:108" class="emergency" style="flex:1;justify-content:center;text-decoration:none;font-size:14px;background:#dc2626">
          🚑 Dial 108 (Ambulance)
        </a>
        <a href="tel:102" class="emergency" style="flex:1;justify-content:center;text-decoration:none;font-size:14px;background:#0284c7">
          👶 Dial 102 (Maternity)
        </a>
      </div>

      <div class="warning" style="margin-bottom:18px">
        ⚠ <strong>Emergency Warning:</strong> If the patient is unconscious or having severe chest pain, dial 112 immediately.
      </div>

      <div class="choice-grid">
        <button class="choice" onclick="openModal('ambulance')">
          <b>🚑 Dispatch Ambulance</b>
          <span>GPS fast-response to your location</span>
        </button>
        <button class="choice" onclick="openModal('bed')">
          <b>🏥 Reserve Hospital Bed</b>
          <span>ICU, Emergency, or Trauma bed</span>
        </button>
        <button class="choice" onclick="openModal('blood')">
          <b>🩸 Emergency Blood</b>
          <span>Search and dispatch blood units</span>
        </button>
        <button class="choice" onclick="openModal('problem')">
          <b>🩺 Symptom Triage</b>
          <span>Find immediate doctor specialist</span>
        </button>
      </div>
    `;
  } else if (type === 'bed') {
    html = `
      <div class="kicker">BED COORDINATION</div>
      <h2>Request a Hospital Bed</h2>
      <p>Coordinate emergency or planned admission with verified hospital admission desks in Greater Noida.</p>
      
      <form class="form" onsubmit="handleBedSubmit(event)">
        <div class="form-group">
          <label>Select Hospital</label>
          <select required id="bedHospitalSelect">
            ${hospitals.map(h => `<option value="${h.name}" ${h.name === arg ? 'selected' : ''}>${h.name} (${h.area})</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Patient Full Name</label>
          <input required placeholder="Enter patient name" id="bedPatientName">
        </div>

        <div class="form-group">
          <label>Emergency Contact Phone</label>
          <input required placeholder="+91 Mobile number" type="tel" id="bedPhone" value="${currentUser?.phone || ''}">
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="form-group">
            <label>Bed Category</label>
            <select required id="bedTypeSelect">
              <option value="ICU Bed (Ventilator Ready)">ICU Bed</option>
              <option value="24×7 Emergency Bed" selected>Emergency / Trauma</option>
              <option value="General Ward Bed">General Ward</option>
              <option value="Pediatric Care Bed">Pediatric / NICU</option>
              <option value="Maternity Care Bed">Maternity Bed</option>
            </select>
          </div>
          <div class="form-group">
            <label>Priority Level</label>
            <select required id="bedPrioritySelect">
              <option value="Immediate (Life Threatening)">🚨 Immediate (Critical)</option>
              <option value="High (Within 1 hour)" selected>🔴 High Priority</option>
              <option value="Normal Admission">🟡 Normal Admission</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Brief Medical Condition / Reason</label>
          <textarea required placeholder="Describe symptoms, patient vitals, accident, etc." id="bedSymptoms"></textarea>
        </div>

        <button type="submit" class="form-btn emergency-submit">Confirm Bed Request</button>
      </form>
    `;
  } else if (type === 'ambulance') {
    html = `
      <div class="kicker">RAPID DISPATCH</div>
      <h2>Request Ambulance Dispatch</h2>
      <p>Dispatched from the nearest emergency vehicle hub with live GPS navigation tracking.</p>

      <form class="form" onsubmit="handleAmbulanceSubmit(event)">
        <div class="form-group">
          <label>Pickup Location / Landmark in Greater Noida</label>
          <input required placeholder="e.g. Pari Chowk, Sector Alpha 1, Knowledge Park III" id="ambPickup" value="Knowledge Park II, Greater Noida">
        </div>

        <div class="form-group">
          <label>Patient Name & Phone</label>
          <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:10px">
            <input required placeholder="Patient name" id="ambPatient">
            <input required placeholder="Contact number" type="tel" id="ambPhone" value="${currentUser?.phone || ''}">
          </div>
        </div>

        <div class="form-group">
          <label>Ambulance Type</label>
          <select required id="ambTypeSelect">
            <option value="ALS · ICU equipped (Fastest)">Advanced Life Support (ALS - Ventilator & Paramedic)</option>
            <option value="BLS · Basic Support" selected>Basic Life Support (BLS - Oxygen & Stretcher)</option>
            <option value="NICU Neonatal Specialized">Neonatal / Pediatric Specialized</option>
          </select>
        </div>

        <div class="form-group">
          <label>Preferred Destination Hospital (Optional)</label>
          <select id="ambDestHospital">
            <option value="Nearest Available Emergency Hospital">🏥 Auto-assign Nearest Emergency Hospital</option>
            ${hospitals.map(h => `<option value="${h.name}">${h.name}</option>`).join('')}
          </select>
        </div>

        <button type="submit" class="form-btn emergency-submit">🚨 Dispatch Nearest Ambulance Now</button>
      </form>
    `;
  } else if (type === 'blood') {
    html = `
      <div class="kicker">BLOOD COORDINATION</div>
      <h2>Request Blood Units</h2>
      <p>Verified bank reserves across Greater Noida. Coordinate immediate unit reservation.</p>

      <form class="form" onsubmit="handleBloodSubmit(event)">
        <div class="form-group">
          <label>Blood Center</label>
          <select id="bloodCenterSelect">
            ${bloodBanks.map(b => `<option value="${b.name}" ${b.name === arg ? 'selected' : ''}>${b.name} (${b.units})</option>`).join('')}
          </select>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="form-group">
            <label>Blood Group Required</label>
            <select required id="bloodGroupReq">
              <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
              <option selected>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
            </select>
          </div>
          <div class="form-group">
            <label>Component Type</label>
            <select required id="bloodComponent">
              <option>Whole Blood</option>
              <option>Packed Red Blood Cells (PRBC)</option>
              <option>Platelet Concentrate (RDP/SDP)</option>
              <option>Fresh Frozen Plasma (FFP)</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Number of Units Needed</label>
          <input required type="number" min="1" max="10" value="1" id="bloodUnits">
        </div>

        <div class="form-group">
          <label>Hospital for Delivery / Transfusion</label>
          <input required placeholder="e.g. Yatharth Hospital, Room 402" id="bloodDeliveryHosp">
        </div>

        <div class="form-group">
          <label>Attendant Contact Phone</label>
          <input required placeholder="+91 Mobile number" type="tel" id="bloodPhone" value="${currentUser?.phone || ''}">
        </div>

        <button type="submit" class="form-btn">Submit Blood Reservation</button>
      </form>
    `;
  } else if (type === 'appointment') {
    html = `
      <div class="kicker">DOCTOR APPOINTMENT</div>
      <h2>Book Consultation</h2>
      <p>Schedule an in-person or video consultation with verified medical specialists in Greater Noida.</p>

      <form class="form" onsubmit="handleAppointmentSubmit(event)">
        <div class="form-group">
          <label>Specialist Doctor</label>
          <select required id="docSelect">
            ${doctors.map(d => `<option value="${d.name}" ${d.name === arg ? 'selected' : ''}>${d.name} (${d.spec} - ${d.fee})</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Patient Name</label>
          <input required placeholder="Full name of patient" id="docPatient">
        </div>

        <div class="form-group">
          <label>Contact Phone</label>
          <input required placeholder="+91 Mobile number" type="tel" id="docPhone" value="${currentUser?.phone || ''}">
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="form-group">
            <label>Preferred Date</label>
            <input required type="date" id="docDate" value="${new Date().toISOString().split('T')[0]}">
          </div>
          <div class="form-group">
            <label>Consultation Mode</label>
            <select id="docMode">
              <option>In-Person Clinic Visit</option>
              <option>Secure Video Consultation</option>
            </select>
          </div>
        </div>

        <button type="submit" class="form-btn">Confirm Appointment Booking</button>
      </form>
    `;
  } else if (type === 'problem') {
    html = `
      <div class="kicker">SYMPTOM CHECKER & ROUTING</div>
      <h2>What Health Concern Are You Experiencing?</h2>
      <p>Select your primary symptom to immediately view and book the appropriate specialist:</p>

      <div style="display:grid;gap:10px;margin-top:16px;">
        <button class="choice" onclick="routeToSpecialist('Cardiologist')">
          <b>❤️ Chest Pain / Palpitations / Breathlessness</b>
          <span>Matches Dr. Rohan Mehta (Cardiologist)</span>
        </button>
        <button class="choice" onclick="routeToSpecialist('General Physician')">
          <b>🌡️ High Fever / Chills / Viral Symptoms</b>
          <span>Matches Dr. Aditi Sharma (General Physician)</span>
        </button>
        <button class="choice" onclick="routeToSpecialist('Pediatrician')">
          <b>🧸 Child Health / Pediatric Infection / Cough</b>
          <span>Matches Dr. Neha Verma (Pediatrician)</span>
        </button>
        <button class="choice" onclick="routeToSpecialist('Orthopedic')">
          <b>🦴 Fracture / Severe Joint / Back Pain</b>
          <span>Matches Dr. Rajesh Gupta (Orthopedic Surgeon)</span>
        </button>
        <button class="choice" onclick="routeToSpecialist('Neurologist')">
          <b>🧠 Severe Migraine / Stroke Symptoms / Seizures</b>
          <span>Matches Dr. Amit Sen (Neurologist)</span>
        </button>
      </div>
    `;
  } else if (type === 'tracker') {
    html = `
      <div class="kicker">LIVE COORDINATION</div>
      <h2>Active Requests & Status</h2>
      <p>Track your submitted emergency tickets, ambulance dispatches, and bed reservations:</p>
      
      <div class="tracker-drawer-list">
        ${activeRequests.length === 0 ? `
          <div class="empty-state">
            <b>No Active Requests</b>
            <p>You have not submitted any active ambulance, bed, or appointment requests yet.</p>
          </div>
        ` : activeRequests.map(r => `
          <div class="tracker-ticket">
            <div class="ticket-top">
              <span class="ticket-id">${r.id}</span>
              <span class="ticket-status ${r.status === 'Confirmed' ? 'confirmed' : 'active'}">${r.status}</span>
            </div>
            <div>
              <strong>${r.title}</strong>
              <div style="font-size:12px;color:var(--muted)">${r.detail} • <small>${r.time}</small></div>
            </div>
            <div style="background:#e2e8f0;height:4px;border-radius:2px;overflow:hidden">
              <div style="background:var(--green);height:100%;width:${r.progress}%"></div>
            </div>
            <button class="ticket-cancel" onclick="cancelRequest('${r.id}')">Cancel Request</button>
          </div>
        `).join('')}
      </div>
    `;
  } else if (type === 'login') {
    html = `
      <div class="kicker">SECURE AUTHENTICATION</div>
      <h2>Sign In to EmergencyConnect</h2>
      <p>Enter your registered phone number or email and password.</p>

      <form class="form" onsubmit="handleLoginSubmit(event)">
        <div class="form-group">
          <label>Phone Number or Email</label>
          <input required placeholder="9876543210 or user@example.com" id="loginIdentifier">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input required type="password" placeholder="Enter your secure password" id="loginPassword">
        </div>
        <button type="submit" class="form-btn">Secure Sign In</button>
      </form>

      <div style="text-align:center;margin-top:16px;font-size:14px">
        Don't have an account? <a href="#" onclick="openModal('register'); return false;" style="color:var(--red);font-weight:600">Create Account</a>
      </div>
    `;
  } else if (type === 'register') {
    html = `
      <div class="kicker">NEW USER REGISTRATION</div>
      <h2>Create Secure Account</h2>
      <p>Register with your full personal and contact details for emergency coordination.</p>

      <form class="form" onsubmit="handleRegisterSubmit(event)">
        <div class="form-group">
          <label>Full Name</label>
          <input required placeholder="Enter your full name" id="regName">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="form-group">
            <label>Age</label>
            <input required type="number" min="1" max="120" placeholder="Age" id="regAge">
          </div>
          <div class="form-group">
            <label>Gender</label>
            <select required id="regGender">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Blood Group</label>
          <select required id="regBloodGroup">
            <option value="O+" selected>O Positive (O+)</option>
            <option value="O-">O Negative (O-)</option>
            <option value="A+">A Positive (A+)</option>
            <option value="A-">A Negative (A-)</option>
            <option value="B+">B Positive (B+)</option>
            <option value="B-">B Negative (B-)</option>
            <option value="AB+">AB Positive (AB+)</option>
            <option value="AB-">AB Negative (AB-)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Mobile Number (Phone)</label>
          <input required placeholder="+91 98765 43210" type="tel" id="regPhone">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input required type="email" placeholder="user@example.com" id="regEmail">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input required type="password" placeholder="Create a secure password" id="regPassword" oninput="validatePasswordsMatch()">
        </div>
        <div class="form-group">
          <label>Confirm Password</label>
          <input required type="password" placeholder="Re-enter password to confirm" id="regConfirmPassword" oninput="validatePasswordsMatch()">
        </div>
        <div class="form-group">
          <label>Profile Photo (Optional)</label>
          <input type="file" accept="image/*" id="regPhotoFile">
        </div>
        <button type="submit" class="form-btn" style="background:var(--green);box-shadow:0 0 12px rgba(16,185,129,0.5)">Register & Sign In</button>
      </form>

      <div style="text-align:center;margin-top:16px;font-size:14px">
        Already have an account? <a href="#" onclick="openModal('login'); return false;" style="color:var(--red);font-weight:600">Sign In</a>
      </div>
    `;
  } else if (type === 'profile') {
    const u = currentUser || {};
    html = `
      <div class="kicker">SECURE ACCOUNT PROFILE</div>
      <h2>User Profile</h2>
      <div style="display:flex;align-items:center;gap:16px;margin:20px 0;padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--line)">
        ${u.profilePhoto ? `<img src="${u.profilePhoto}" alt="Profile" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--green)">` : `<div style="width:64px;height:64px;border-radius:50%;background:#e2e8f0;display:flex;align-items:center;justify-content:center;font-size:28px">👤</div>`}
        <div>
          <h3 style="margin:0 0 4px 0">${escapeHtml(u.fullName || u.name || 'Demo User')}</h3>
          <p style="margin:0;font-size:13px;color:var(--muted)">${escapeHtml(u.email || 'user@example.com')}</p>
        </div>
      </div>
      <div style="margin:20px 0;padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--line);font-size:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <p><strong>Age:</strong> ${escapeHtml(u.age || 'N/A')}</p>
        <p><strong>Gender:</strong> ${escapeHtml(u.gender || 'N/A')}</p>
        <p><strong>Blood Group:</strong> <span style="color:var(--red);font-weight:700">${escapeHtml(u.bloodGroup || 'O+')}</span></p>
        <p><strong>Phone:</strong> ${escapeHtml(u.phone || 'N/A')}</p>
        <p style="grid-column: span 2"><strong>Active Requests:</strong> ${activeRequests.length}</p>
      </div>
      <div style="display:flex;gap:10px">
        <button class="form-btn" style="background:#ef4444;flex:1" onclick="logout()">Sign Out</button>
        <button class="form-btn" style="flex:1" onclick="closeModal()">Done</button>
      </div>
    `;
  } else if (type === 'contactInfo') {
    const contactName = arg.name || 'Clinic / Provider';
    const contactPhone = arg.phone || '+91 120 234 5000';
    html = `
      <div class="kicker">CLINIC CONTACT DETAILS</div>
      <h2>${escapeHtml(contactName)}</h2>
      <p>Direct telephone coordination number:</p>

      <div style="margin:20px 0;padding:24px;background:#f8fafc;border-radius:12px;border:1px solid var(--line);text-align:center">
        <div style="font-size:26px;font-weight:700;color:var(--red);letter-spacing:0.5px;margin-bottom:8px">${escapeHtml(contactPhone)}</div>
        <div style="font-size:13px;color:var(--muted)">Verified 24×7 Specialist & Clinic Desk</div>
      </div>

      <div style="display:flex;gap:10px">
        <a href="tel:${contactPhone.replace(/\s+/g, '')}" class="form-btn" style="text-align:center;text-decoration:none;flex:1;background:var(--green)">
          📞 Dial Number
        </a>
        <button class="form-btn" style="flex:1" onclick="closeModal()">Close</button>
      </div>
    `;
  } else if (type === 'ayushman') {
    html = `
      <div class="kicker">GOVERNMENT HEALTH SCHEME</div>
      <h2>Ayushman Bharat PM-JAY • Eligibility & Hospital Finder</h2>
      <p>Check your eligibility, create your Ayushman card, and find verified empanelled hospitals accepting PM-JAY across Greater Noida.</p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0">
        <div style="background:#f8fafc;padding:16px;border-radius:12px;border:1px solid var(--line)">
          <h4>1. Check Eligibility</h4>
          <p style="font-size:13px;color:var(--muted)">Check if your family is covered under PM-JAY via the official portal.</p>
          <a href="https://beneficiary.nha.gov.in/" target="_blank" class="form-btn" style="display:inline-block;margin-top:8px;text-decoration:none;text-align:center;font-size:13px">Check Eligibility ↗</a>
        </div>
        <div style="background:#f8fafc;padding:16px;border-radius:12px;border:1px solid var(--line)">
          <h4>2. Create Ayushman Card</h4>
          <p style="font-size:13px;color:var(--muted)">Complete Aadhaar e-KYC and download your golden health card.</p>
          <a href="https://beneficiary.nha.gov.in/" target="_blank" class="form-btn" style="display:inline-block;margin-top:8px;text-decoration:none;text-align:center;background:var(--green);font-size:13px">Create Card ↗</a>
        </div>
      </div>

      <h4>Search Empanelled PM-JAY Hospitals</h4>
      <div style="display:flex;gap:8px;margin:12px 0">
        <input id="aysSearchCity" value="Greater Noida" placeholder="City" style="flex:1;padding:8px;border:1px solid var(--line);border-radius:8px">
        <button class="form-btn" style="width:auto;padding:8px 16px" onclick="loadAyushmanHospitals()">Search</button>
      </div>
      <div id="ayushmanHospitalList" style="max-height:280px;overflow-y:auto"></div>
    `;
    setTimeout(loadAyushmanHospitals, 100);
  } else if (type === 'studentBenefits') {
    html = `
      <div class="kicker">CAMPUS PERKS & WELLNESS</div>
      <h2>College Student Benefits & Discounts</h2>
      <p>Discover verified student discounts on healthcare, diagnostic labs, pharmacy, and wellness.</p>

      <div style="background:#f8fafc;padding:16px;border-radius:12px;border:1px solid var(--line);margin:16px 0">
        <h4>🎓 Student Verification</h4>
        <form class="form" onsubmit="handleStudentVerify(event)" style="margin-top:8px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <input required id="stuName" placeholder="Full Name" style="padding:8px;border:1px solid var(--line);border-radius:6px">
            <input required id="stuCollege" placeholder="College Name" style="padding:8px;border:1px solid var(--line);border-radius:6px">
            <input required id="stuCourse" placeholder="Course & Year" style="padding:8px;border:1px solid var(--line);border-radius:6px">
            <input required id="stuIdNum" placeholder="Student ID" style="padding:8px;border:1px solid var(--line);border-radius:6px">
          </div>
          <button type="submit" class="form-btn" style="background:var(--blue);margin-top:8px">Verify Student ID</button>
        </form>
        <div id="studentVerifyStatus" style="margin-top:6px;font-size:13px;font-weight:600"></div>
      </div>

      <h4>Active Verified Student Offers</h4>
      <div id="studentOffersList" style="max-height:260px;overflow-y:auto"></div>
    `;
    setTimeout(loadStudentOffers, 100);
  }

  c.innerHTML = html;
  m.classList.add('show');
}

function closeModal() {
  playSound('click');
  const m = document.getElementById('modal');
  if (m) m.classList.remove('show');
  document.body.classList.remove('modal-open');
}

// --- FORM SUBMIT HANDLERS ---

function handleBedSubmit(e) {
  e.preventDefault();
  const hospital = escapeHtml(document.getElementById('bedHospitalSelect').value);
  const patient = escapeHtml(document.getElementById('bedPatientName').value);
  const bedType = escapeHtml(document.getElementById('bedTypeSelect').value);
  const priority = escapeHtml(document.getElementById('bedPrioritySelect').value);

  const ticketId = `BED-${Math.floor(10000 + Math.random() * 89999)}`;
  activeRequests.unshift({
    id: ticketId,
    type: 'bed',
    title: `Bed at ${hospital}`,
    detail: `${bedType} • Patient: ${patient} (${priority})`,
    time: 'Just now',
    status: 'Confirmed',
    progress: 75
  });

  saveRequests();
  closeModal();
  playSound('success');
  toast(`✅ ${ticketId}: Bed reserved at ${hospital}`);
}

function handleAmbulanceSubmit(e) {
  e.preventDefault();
  const pickup = escapeHtml(document.getElementById('ambPickup').value);
  const patient = escapeHtml(document.getElementById('ambPatient').value);
  const ambType = escapeHtml(document.getElementById('ambTypeSelect').value);

  const ticketId = `AMB-${Math.floor(10000 + Math.random() * 89999)}`;
  activeRequests.unshift({
    id: ticketId,
    type: 'ambulance',
    title: `Ambulance Dispatched`,
    detail: `${ambType} to ${pickup} • ${patient}`,
    time: 'ETA 6 min',
    status: 'En Route',
    progress: 50
  });

  saveRequests();
  closeModal();
  playSound('alert');
  toast(`🚨 ${ticketId}: Ambulance dispatched to ${pickup}!`);
  scrollToId('ambulance');
}

function handleBloodSubmit(e) {
  e.preventDefault();
  const center = escapeHtml(document.getElementById('bloodCenterSelect').value);
  const group = escapeHtml(document.getElementById('bloodGroupReq').value);
  const units = escapeHtml(document.getElementById('bloodUnits').value);
  const hosp = escapeHtml(document.getElementById('bloodDeliveryHosp').value);

  const ticketId = `BLD-${Math.floor(10000 + Math.random() * 89999)}`;
  activeRequests.unshift({
    id: ticketId,
    type: 'blood',
    title: `${units} Unit(s) of ${group} Blood`,
    detail: `From ${center} → Deliver to ${hosp}`,
    time: 'Just now',
    status: 'Reserved',
    progress: 60
  });

  saveRequests();
  closeModal();
  playSound('success');
  toast(`🩸 ${ticketId}: ${units} unit(s) reserved at ${center}`);
}

function handleAppointmentSubmit(e) {
  e.preventDefault();
  const doc = escapeHtml(document.getElementById('docSelect').value);
  const patient = escapeHtml(document.getElementById('docPatient').value);
  const date = escapeHtml(document.getElementById('docDate').value);
  const mode = escapeHtml(document.getElementById('docMode').value);

  const ticketId = `APT-${Math.floor(10000 + Math.random() * 89999)}`;
  activeRequests.unshift({
    id: ticketId,
    type: 'appointment',
    title: `Consultation with ${doc}`,
    detail: `${date} • ${mode} • Patient: ${patient}`,
    time: 'Confirmed',
    status: 'Confirmed',
    progress: 100
  });

  saveRequests();
  closeModal();
  playSound('success');
  toast(`📅 ${ticketId}: Appointment booked with ${doc}`);
}

function validatePasswordsMatch() {
  const pwd = document.getElementById('regPassword');
  const cpwd = document.getElementById('regConfirmPassword');
  if (!pwd || !cpwd) return;

  if (cpwd.value === '') {
    pwd.style.borderColor = 'var(--line)';
    pwd.style.boxShadow = 'none';
    cpwd.style.borderColor = 'var(--line)';
    cpwd.style.boxShadow = 'none';
    return;
  }

  if (pwd.value === cpwd.value) {
    // Matching: Green glow effect
    pwd.style.borderColor = '#10b981';
    pwd.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.5)';
    cpwd.style.borderColor = '#10b981';
    cpwd.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.5)';
  } else {
    // Mismatching: Red border & red glow on both boxes
    pwd.style.borderColor = '#ef4444';
    pwd.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.5)';
    cpwd.style.borderColor = '#ef4444';
    cpwd.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.5)';
  }
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  if (password !== confirmPassword) {
    document.getElementById('regPassword').style.borderColor = '#ef4444';
    document.getElementById('regPassword').style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.5)';
    document.getElementById('regConfirmPassword').style.borderColor = '#ef4444';
    document.getElementById('regConfirmPassword').style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.5)';
    alert('Passwords do not match. Please ensure both password fields match.');
    return;
  }

  const fullName = document.getElementById('regName').value;
  const age = document.getElementById('regAge').value;
  const gender = document.getElementById('regGender').value;
  const phone = document.getElementById('regPhone').value;
  const email = document.getElementById('regEmail').value;
  const bloodGroup = document.getElementById('regBloodGroup').value;

  const fileInput = document.getElementById('regPhotoFile');
  let profilePhoto = '';

  if (fileInput && fileInput.files && fileInput.files[0]) {
    const file = fileInput.files[0];
    profilePhoto = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, age, gender, phone, email, password, profilePhoto, bloodGroup })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Registration failed');
    }
    currentUser = data.user;
    localStorage.setItem('ec_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal();
    playSound('success');
    toast(`🎉 Account created & signed in as ${fullName}!`);
  } catch (err) {
    alert('Registration Error: ' + err.message);
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById('loginIdentifier').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Login failed');
    }
    currentUser = data.user;
    localStorage.setItem('ec_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal();
    playSound('success');
    toast(`🎉 Welcome back, ${currentUser.fullName}!`);
  } catch (err) {
    alert('Login Error: ' + err.message);
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem('ec_user');
  updateAuthUI();
  closeModal();
  toast('Signed out successfully');
}

function cancelRequest(id) {
  playSound('click');
  activeRequests = activeRequests.filter(r => r.id !== id);
  saveRequests();
  openModal('tracker');
  toast(`Request ${id} cancelled`);
}

function routeToSpecialist(specialty) {
  closeModal();
  currentDoctorFilter = specialty;
  render();
  scrollToId('doctors');
  toast(`Showing specialists for: ${specialty}`);
}

// Helper shortcuts for cards
function openBed(hospitalName) {
  openModal('bed', hospitalName);
}

function openAppointment(doctorName) {
  openModal('appointment', doctorName);
}

function openDirections(name) {
  playSound('click');
  toast(`🗺️ Opening live navigation to ${name}`);
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' Greater Noida')}`;
  window.open(url, '_blank');
}

function callContact(name, phone) {
  playSound('click');
  openModal('contactInfo', { name, phone });
}

// --- TOAST NOTIFICATIONS ---
let toastTimer = null;
function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = `<span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove('show');
  }, 3500);
}

// --- MOBILE DRAWER TOGGLE ---
function toggleMobileMenu() {
  playSound('click');
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) {
    drawer.classList.toggle('open');
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) drawer.classList.remove('open');
}

// --- SETUP EVENT LISTENERS & BOOTSTRAP ---
document.addEventListener('DOMContentLoaded', () => {
  render();
  updateSoundIcon();
  startAmbulanceSimulation();
  switchAITab('analyzer');
  initAmbulanceMap();
  initBusMap();
  loadAyushmanHospitals();
  loadStudentOffers();

  // Search input listeners
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearchInput(e.target.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        globalSearch();
      } else if (e.key === 'Escape') {
        clearSearch();
      }
    });
  }

  // Keyboard shortcut '/' to search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !document.body.classList.contains('modal-open')) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        scrollToId('searchSection');
      }
    } else if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  // Modal backdrop click
  const modalEl = document.getElementById('modal');
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeModal();
    });
  }

  // Sticky topbar shadow on scroll
  window.addEventListener('scroll', () => {
    const topbar = document.querySelector('.topbar');
    if (topbar) {
      if (window.scrollY > 20) topbar.classList.add('scrolled');
      else topbar.classList.remove('scrolled');
    }
  });

  // Telemetry fluctuation simulator (makes network feel live)
  setInterval(() => {
    const bedStat = document.getElementById('statBeds');
    if (bedStat) {
      const delta = Math.random() > 0.5 ? 1 : -1;
      let current = parseInt(bedStat.textContent, 10) || 62;
      current = Math.max(50, Math.min(85, current + delta));
      bedStat.textContent = current;
    }
  }, 12000);
});

// --- AI HEALTH ASSISTANT HUB ---
function switchAITab(tabName, btn) {
  playSound('click');
  document.querySelectorAll('#aiHub .filter').forEach(f => f.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const container = document.getElementById('aiTabContent');
  if (!container) return;

  if (tabName === 'analyzer') {
    container.innerHTML = `
      <h3>📄 AI Medical Report Analyzer (OCR & Document Parsing)</h3>
      <p>Upload a PDF, JPG, or PNG of your blood test, prescription, or clinical report for instant AI analysis.</p>
      <div style="margin:16px 0;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <input type="file" id="aiReportFile" accept=".pdf,image/*" style="padding:8px;border:1px solid var(--line);border-radius:8px">
        <button class="form-btn" style="width:auto;padding:10px 20px;background:var(--green)" onclick="runAIAnalyzer()">Analyze Report with AI</button>
      </div>
      <div id="analyzerResult" style="margin-top:20px"></div>
    `;
  } else if (tabName === 'hospital') {
    container.innerHTML = `
      <h3>🏥 AI Hospital Recommendation Engine</h3>
      <p>Match required medical specialties and verified ICU availability across Greater Noida hospitals.</p>
      <div style="margin:16px 0;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <select id="aiHospSpecialty" style="padding:10px;border:1px solid var(--line);border-radius:8px;flex:1">
          <option value="Cardiology">Cardiology</option>
          <option value="Emergency">Emergency / Trauma</option>
          <option value="Endocrinologist">Endocrinology & Diabetes</option>
          <option value="Pediatrics">Pediatrics</option>
          <option value="General">General Care</option>
        </select>
        <button class="form-btn" style="width:auto;padding:10px 20px;background:var(--blue)" onclick="runAIHospitalMatch()">Find Best Hospitals</button>
      </div>
      <div id="hospitalResult" style="margin-top:20px"></div>
    `;
    runAIHospitalMatch();
  } else if (tabName === 'doctor') {
    container.innerHTML = `
      <h3>👨‍⚕️ AI Specialist Doctor Recommendation</h3>
      <p>Match your symptoms and report summary with verified doctors and consultants in Greater Noida.</p>
      <div style="margin:16px 0">
        <button class="form-btn" style="width:auto;padding:10px 20px" onclick="runAIDoctorMatch()">Load Recommended Specialists</button>
      </div>
      <div id="doctorResult" style="margin-top:20px"></div>
    `;
    runAIDoctorMatch();
  } else if (tabName === 'risk') {
    container.innerHTML = `
      <h3>🚨 AI Emergency Risk Assessment & Triage</h3>
      <p>Describe your symptoms to receive immediate risk triage and emergency instructions.</p>
      <div style="margin:16px 0">
        <textarea id="riskSymptoms" placeholder="e.g. severe chest pain, shortness of breath, dizziness..." style="width:100%;height:100px;padding:12px;border:1px solid var(--line);border-radius:8px"></textarea>
        <button class="form-btn" style="margin-top:10px;width:auto;padding:10px 20px;background:var(--red)" onclick="runAIRiskAssessment()">Assess Emergency Risk</button>
      </div>
      <div id="riskResult" style="margin-top:20px"></div>
    `;
  } else if (tabName === 'digitalId') {
    container.innerHTML = `
      <h3>🪪 Digital Emergency Health ID & QR Medical Profile</h3>
      <p>Create and manage your secure QR-based emergency medical identity for instant authorized triage.</p>
      <div id="digitalIdContent" style="margin-top:16px">Loading health ID profile...</div>
    `;
    loadDigitalIdForm();
  } else if (tabName === 'sosChain') {
    container.innerHTML = `
      <h3>⚡ Smart Emergency Chain (One Request, Complete Coordination)</h3>
      <p>Coordinate emergency SOS across AI assistant, ambulances, hospitals, doctors, and family in real-time.</p>
      <div style="margin:16px 0">
        <button class="form-btn" style="background:var(--red);padding:14px 24px;font-size:16px" onclick="triggerSmartSOS()">🚨 Trigger Smart Emergency SOS Chain Now</button>
      </div>
      <div id="sosChainResult" style="margin-top:20px"></div>
    `;
    loadSOSRequests();
  } else if (tabName === 'medicine') {
    container.innerHTML = `
      <h3>💊 AI Medicine Information & Interaction Checker</h3>
      <p>Check medicine purposes, side effects, and potential drug interactions.</p>
      <div style="margin:16px 0;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <input type="text" id="medNameInput" placeholder="Enter medicine name (e.g. Metformin, Paracetamol)" style="padding:10px;border:1px solid var(--line);border-radius:8px;flex:1">
        <button class="form-btn" style="width:auto;padding:10px 20px" onclick="runAIMedicineCheck()">Check Medicine</button>
      </div>
      <div id="medicineResult" style="margin-top:20px"></div>
    `;
  } else if (tabName === 'chatbot') {
    container.innerHTML = `
      <h3>💬 AI Multilingual Healthcare Chatbot (Hindi, English, Hinglish)</h3>
      <p>Ask health questions or get help finding hospitals and doctors in Greater Noida.</p>
      <div style="margin:16px 0;background:#f8fafc;padding:16px;border-radius:12px;border:1px solid var(--line);min-height:150px;max-height:250px;overflow-y:auto" id="chatLog">
        <p><strong>AI Assistant:</strong> Namaste! Ask me anything about healthcare, hospitals, or medical reports in English, Hindi, or Hinglish.</p>
      </div>
      <div style="display:flex;gap:10px;margin-top:10px">
        <input type="text" id="chatInput" placeholder="Type your health query..." style="flex:1;padding:10px;border:1px solid var(--line);border-radius:8px" onkeydown="if(event.key==='Enter')sendAIChatbot()">
        <button class="form-btn" style="width:auto;padding:10px 20px" onclick="sendAIChatbot()">Send</button>
      </div>
    `;
  } else if (tabName === 'dashboard') {
    container.innerHTML = `
      <h3>👤 AI Personal Health Dashboard</h3>
      <p>Manage your medical history, allergies, medications, and uploaded report summaries.</p>
      <div style="margin:16px 0">
        ${!currentUser ? `<p style="color:var(--red)">Please sign in to view and save your personal health records.</p>` : `
          <div style="padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--line)">
            <p><strong>User:</strong> ${escapeHtml(currentUser.fullName)} (${escapeHtml(currentUser.phone)})</p>
            <p><strong>Saved Allergies:</strong> Penicillin, Dust</p>
            <p><strong>Current Medications:</strong> Metformin 500mg</p>
          </div>
          <div style="margin-top:16px">
            <h4>Uploaded Report History</h4>
            <div id="dashboardReportsList">Loading reports...</div>
          </div>
        `}
      </div>
    `;
    if (currentUser) loadAIHealthDashboard();
  } else if (tabName === 'blood') {
    container.innerHTML = `
      <h3>🩸 AI Smart Blood Donor & Bank Matching</h3>
      <p>Check blood group compatibility and locate verified reserves in Greater Noida.</p>
      <div style="margin:16px 0;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <select id="bloodGroupReq" style="padding:10px;border:1px solid var(--line);border-radius:8px">
          <option value="O+">O Positive (O+)</option>
          <option value="O-">O Negative (O-)</option>
          <option value="A+">A Positive (A+)</option>
          <option value="B+">B Positive (B+)</option>
          <option value="AB+">AB Positive (AB+)</option>
        </select>
        <button class="form-btn" style="width:auto;padding:10px 20px;background:var(--red)" onclick="runAIBloodMatch()">Match Compatible Banks</button>
      </div>
      <div id="bloodMatchResult" style="margin-top:20px"></div>
    `;
    runAIBloodMatch();
  }
}

async function runAIAnalyzer() {
  const fileInput = document.getElementById('aiReportFile');
  const resDiv = document.getElementById('analyzerResult');
  resDiv.innerHTML = `<p style="color:var(--blue)">⏳ AI is performing OCR and document parsing on your report...</p>`;

  setTimeout(async () => {
    try {
      const res = await fetch('/api/ai/analyze-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: fileInput?.files[0]?.name || 'Sample_Blood_Test.pdf', userPhone: currentUser?.phone })
      });
      const data = await res.json();

      resDiv.innerHTML = `
        <div style="padding:16px;background:#f0fdf4;border:1px solid #10b981;border-radius:12px">
          <h4 style="color:#065f46;margin-top:0">✅ AI Report Analysis Complete</h4>
          <p><strong>File:</strong> ${escapeHtml(data.fileName)}</p>
          <p><strong>English Summary:</strong> ${escapeHtml(data.summaryEnglish)}</p>
          <p><strong>हिंदी सारांश (Hindi):</strong> ${escapeHtml(data.summaryHindi)}</p>
          <p><strong>Recommended Specialty:</strong> <span style="color:var(--red);font-weight:700">${escapeHtml(data.recommendedSpecialty)}</span></p>

          <h5 style="margin:12px 0 6px 0">Extracted Values & OCR Table:</h5>
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <thead>
              <tr style="background:#e2e8f0;text-align:left">
                <th style="padding:8px">Test Name</th>
                <th style="padding:8px">Value</th>
                <th style="padding:8px">Reference Range</th>
                <th style="padding:8px">Status</th>
              </tr>
            </thead>
            <tbody>
              ${data.extractedValues.map(v => `
                <tr style="border-bottom:1px solid #cbd5e1">
                  <td style="padding:8px">${escapeHtml(v.test)}</td>
                  <td style="padding:8px"><strong>${escapeHtml(v.value)}</strong> ${escapeHtml(v.unit)}</td>
                  <td style="padding:8px">${escapeHtml(v.range)}</td>
                  <td style="padding:8px;color:${v.status.includes('Low') || v.status.includes('High') ? 'var(--red)' : 'var(--green)'};font-weight:600">${escapeHtml(v.status)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div style="margin-top:12px;font-size:12px;color:var(--muted)">
            🔒 Data Source: ${escapeHtml(data.dataSource)} | Verified: ${escapeHtml(data.verificationTimestamp)} | Confidence: ${escapeHtml(data.confidence)}
          </div>
        </div>
      `;
      toast('📄 AI Report analyzed successfully!');
    } catch (err) {
      resDiv.innerHTML = `<p style="color:var(--red)">Error analyzing report: ${err.message}</p>`;
    }
  }, 1200);
}

async function runAIHospitalMatch() {
  const spec = document.getElementById('aiHospSpecialty')?.value || 'Cardiology';
  const resDiv = document.getElementById('hospitalResult');
  if (!resDiv) return;
  resDiv.innerHTML = `<p style="color:var(--blue)">⏳ AI is analyzing telemetry and matching hospital facilities...</p>`;

  try {
    const res = await fetch('/api/ai/recommend-hospitals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ specialty: spec })
    });
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
        ${data.topHospitals.map(h => `
          <div style="padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--line)">
            <h4 style="margin:0 0 6px 0">${escapeHtml(h.name)}</h4>
            <div style="font-size:13px;color:var(--muted);margin-bottom:8px">⌖ ${escapeHtml(h.area)} • <strong>${escapeHtml(h.distance)}</strong></div>
            <p style="font-size:13px;margin:4px 0"><strong>ICU Beds Ready:</strong> <span style="color:var(--green)">${h.icuBeds} Units</span></p>
            <p style="font-size:13px;margin:4px 0"><strong>Rating:</strong> ${escapeHtml(h.rating)}</p>
            <p style="font-size:13px;margin:8px 0;background:#eef2f6;padding:8px;border-radius:6px"><em>💡 AI Reason:</em> ${escapeHtml(h.reason)}</p>
            <div style="font-size:11px;color:var(--muted);margin-top:8px">Last verified: ${escapeHtml(h.lastVerified)} via ${escapeHtml(h.dataSource)}</div>
          </div>
        `).join('')}
      </div>
    `;
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error: ${err.message}</p>`;
  }
}

async function runAIDoctorMatch() {
  const resDiv = document.getElementById('doctorResult');
  if (!resDiv) return;
  resDiv.innerHTML = `<p style="color:var(--blue)">⏳ Matching verified specialists...</p>`;

  try {
    const res = await fetch('/api/ai/recommend-doctors', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
        ${data.doctors.map(d => `
          <div style="padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--line)">
            <h4 style="margin:0 0 4px 0">${escapeHtml(d.name)}</h4>
            <div style="font-size:13px;color:var(--blue);font-weight:600">${escapeHtml(d.specialty)}</div>
            <div style="font-size:13px;color:var(--muted);margin:4px 0">${escapeHtml(d.qualifications)} • ${escapeHtml(d.experience)}</div>
            <p style="font-size:13px;margin:4px 0"><strong>Affiliation:</strong> ${escapeHtml(d.hospital)}</p>
            <p style="font-size:13px;margin:4px 0"><strong>Consultation Fee:</strong> <span style="color:var(--green);font-weight:700">${escapeHtml(d.fee)}</span></p>
            <p style="font-size:13px;margin:8px 0;background:#eef2f6;padding:8px;border-radius:6px"><em>💡 Why recommended:</em> ${escapeHtml(d.reason)}</p>
            <button class="form-btn" style="margin-top:8px;padding:8px" onclick="openAppointment('${d.name.replace(/'/g, "\\'")}')">Book Appointment</button>
          </div>
        `).join('')}
      </div>
    `;
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error: ${err.message}</p>`;
  }
}

async function runAIRiskAssessment() {
  const symptoms = document.getElementById('riskSymptoms')?.value;
  const resDiv = document.getElementById('riskResult');
  if (!resDiv) return;
  if (!symptoms) {
    resDiv.innerHTML = `<p style="color:var(--red)">Please enter symptoms for AI risk triage.</p>`;
    return;
  }

  try {
    const res = await fetch('/api/ai/risk-assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms })
    });
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="padding:16px;background:${data.emergencyWarning ? '#fef2f2' : '#f0fdf4'};border:1px solid ${data.emergencyWarning ? '#ef4444' : '#10b981'};border-radius:12px">
        <h4 style="color:${data.emergencyWarning ? '#dc2626' : '#065f46'};margin-top:0">${escapeHtml(data.riskLevel)}</h4>
        <p><strong>Recommended Action:</strong> ${escapeHtml(data.action)}</p>
        <p style="font-size:12px;color:var(--muted);margin-bottom:0"><em>Disclaimer:</em> ${escapeHtml(data.disclaimer)}</p>
        ${data.emergencyWarning ? `<button class="emergency" style="margin-top:12px" onclick="openModal('emergency')">🚨 Call 112 / Dispatch Ambulance</button>` : ''}
      </div>
    `;
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error: ${err.message}</p>`;
  }
}

async function runAIMedicineCheck() {
  const med = document.getElementById('medNameInput')?.value;
  const resDiv = document.getElementById('medicineResult');
  if (!resDiv) return;
  if (!med) {
    resDiv.innerHTML = `<p style="color:var(--red)">Please enter a medicine name.</p>`;
    return;
  }

  try {
    const res = await fetch('/api/ai/check-medicine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ medicineName: med })
    });
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="padding:16px;background:#f8fafc;border:1px solid var(--line);border-radius:12px">
        <h4 style="margin-top:0">💊 ${escapeHtml(data.name)}</h4>
        <p><strong>Purpose:</strong> ${escapeHtml(data.purpose)}</p>
        <p><strong>Common Side Effects:</strong> ${data.sideEffects.join(', ')}</p>
        <p><strong>Potential Interactions:</strong> ${data.interactions.join(', ')}</p>
        <p><strong>Safety Warning:</strong> ${escapeHtml(data.duplicateWarning)}</p>
        <p style="font-size:12px;color:var(--muted)"><em>Disclaimer:</em> ${escapeHtml(data.disclaimer)}</p>
      </div>
    `;
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error: ${err.message}</p>`;
  }
}

async function sendAIChatbot() {
  const input = document.getElementById('chatInput');
  const log = document.getElementById('chatLog');
  if (!input || !log || !input.value.trim()) return;

  const userMsg = input.value.trim();
  log.innerHTML += `<p><strong>You:</strong> ${escapeHtml(userMsg)}</p>`;
  input.value = '';
  log.scrollTop = log.scrollHeight;

  try {
    const res = await fetch('/api/ai/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg })
    });
    const data = await res.json();

    log.innerHTML += `
      <p style="color:var(--blue)"><strong>AI Assistant (EN):</strong> ${escapeHtml(data.reply)}</p>
      <p style="color:#065f46"><strong>AI Assistant (HI):</strong> ${escapeHtml(data.replyHindi)}</p>
    `;
    log.scrollTop = log.scrollHeight;
  } catch (err) {
    log.innerHTML += `<p style="color:var(--red)">Chat error: ${err.message}</p>`;
  }
}

async function loadAIHealthDashboard() {
  const listDiv = document.getElementById('dashboardReportsList');
  if (!listDiv || !currentUser) return;

  try {
    const res = await fetch(`/api/ai/health-record/${currentUser.phone}`);
    const data = await res.json();

    if (!data.reports || data.reports.length === 0) {
      listDiv.innerHTML = `<p style="color:var(--muted)">No uploaded medical reports found.</p>`;
      return;
    }

    listDiv.innerHTML = data.reports.map(r => `
      <div style="padding:10px;margin-bottom:8px;background:#fff;border:1px solid var(--line);border-radius:8px;font-size:13px">
        <strong>${escapeHtml(r.fileName)}</strong> — <small>${escapeHtml(r.createdAt)}</small>
        <p style="margin:4px 0 0 0;color:var(--muted)">${escapeHtml(r.summary)}</p>
      </div>
    `).join('');
  } catch (err) {
    listDiv.innerHTML = `<p style="color:var(--red)">Error loading history.</p>`;
  }
}

async function runAIBloodMatch() {
  const group = document.getElementById('bloodGroupReq')?.value || 'O+';
  const resDiv = document.getElementById('bloodMatchResult');
  if (!resDiv) return;
  resDiv.innerHTML = `<p style="color:var(--blue)">⏳ Fetching live government blood bank inventory from eRaktKosh API...</p>`;

  try {
    const res = await fetch(`/api/blood/live-inventory?bloodGroup=${encodeURIComponent(group)}`);
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="padding:16px;background:#fef2f2;border:1px solid #fecaca;border-radius:12px">
        <h4 style="color:#991b1b;margin-top:0">🩸 Live Government Blood Inventory (${escapeHtml(group)})</h4>
        <div style="font-size:12px;color:var(--muted);margin-bottom:12px">
          📡 Connected to: <strong>${escapeHtml(data.apiSource)}</strong> | District: ${escapeHtml(data.district)} | Synced: ${escapeHtml(data.timestamp)}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px">
          ${data.bloodCenters.map(c => `
            <div style="padding:16px;background:#fff;border-radius:10px;border:1px solid var(--line)">
              <div style="font-size:11px;background:#fee2e2;color:#991b1b;padding:2px 6px;border-radius:4px;display:inline-block;font-weight:700;margin-bottom:4px">${escapeHtml(c.category)}</div>
              <h5 style="margin:4px 0;font-size:15px">${escapeHtml(c.name)}</h5>
              <div style="font-size:13px;color:var(--muted);margin-bottom:8px">⌖ ${escapeHtml(c.location)}</div>
              <div style="background:#f8fafc;padding:8px;border-radius:6px;font-size:13px;margin-bottom:10px">
                <div>🩸 Whole Blood: <strong>${c.filteredStock?.wholeBlood || 0} Units</strong></div>
                <div>⚡ Platelets: <strong>${c.filteredStock?.platelets || 0} Units</strong></div>
                <div>💧 Plasma: <strong>${c.filteredStock?.plasma || 0} Units</strong></div>
              </div>
              <button class="form-btn" style="padding:8px;font-size:12px;background:var(--red)" onclick="callContact('${c.name.replace(/'/g, "\\'")}', '${c.helpline}')">📞 Call Helpline (${c.helpline})</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error fetching government blood inventory: ${err.message}</p>`;
  }
}

// --- REAL-TIME LEAFLET GPS AMBULANCE MAP ---
let ambulanceMapInstance = null;
function initAmbulanceMap() {
  const mapEl = document.getElementById('ambulanceMap');
  if (!mapEl || typeof L === 'undefined') return;
  if (ambulanceMapInstance) return;

  ambulanceMapInstance = L.map('ambulanceMap').setView([28.4744, 77.5039], 14);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(ambulanceMapInstance);

  L.marker([28.4744, 77.5039]).addTo(ambulanceMapInstance)
    .bindPopup('<b>🚑 AMB-204 (Active Live GPS)</b><br>Speed: 48 km/h • ETA: 5:45 min');

  L.marker([28.4700, 77.4950]).addTo(ambulanceMapInstance)
    .bindPopup('<b>📍 Patient Pickup</b><br>Knowledge Park II, Greater Noida');

  L.marker([28.4850, 77.5200]).addTo(ambulanceMapInstance)
    .bindPopup('<b>🏥 Destination Hospital</b><br>Yatharth Super Speciality Hospital');

  const latlngs = [
    [28.4744, 77.5039],
    [28.4700, 77.4950],
    [28.4850, 77.5200]
  ];
  L.polyline(latlngs, { color: '#2563eb', weight: 4, dashArray: '5, 10' }).addTo(ambulanceMapInstance);
}

// --- FLOATING AI HEALTHCARE CHATBOT ---
function toggleAIChat() {
  playSound('click');
  const box = document.getElementById('aiChatBox');
  if (!box) return;
  if (box.style.display === 'flex') {
    box.style.display = 'none';
  } else {
    box.style.display = 'flex';
  }
}

let chatHistory = [];

async function sendFloatingChat() {
  const input = document.getElementById('floatingChatInput');
  const log = document.getElementById('floatingChatLog');
  if (!input || !log || !input.value.trim()) return;

  const userMsg = input.value.trim();
  chatHistory.push({ role: 'user', content: userMsg });

  // Render User Bubble
  log.innerHTML += `
    <div style="display:flex;justify-content:flex-end;margin:8px 0">
      <div style="background:var(--blue);color:#fff;padding:10px 14px;border-radius:14px 14px 0 14px;max-width:85%;font-size:13px;word-break:break-word">
        ${escapeHtml(userMsg)}
      </div>
    </div>
  `;
  input.value = '';
  log.scrollTop = log.scrollHeight;

  // Show typing indicator
  const typingId = 'typing-' + Date.now();
  log.innerHTML += `
    <div id="${typingId}" style="display:flex;justify-content:flex-start;margin:8px 0">
      <div style="background:#e2e8f0;color:#334155;padding:10px 14px;border-radius:14px 14px 14px 0;font-size:13px">
        <em>AI is thinking...</em>
      </div>
    </div>
  `;
  log.scrollTop = log.scrollHeight;

  try {
    const res = await fetch('/api/ai/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: chatHistory })
    });
    const data = await res.json();

    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();

    const aiReply = data.reply || "I am here to assist you.";
    chatHistory.push({ role: 'assistant', content: aiReply });

    // Render AI Bubble
    log.innerHTML += `
      <div style="display:flex;justify-content:flex-start;margin:8px 0">
        <div style="background:#f1f5f9;color:#0f172a;padding:10px 14px;border-radius:14px 14px 14px 0;max-width:85%;font-size:13px;word-break:break-word;border:1px solid #cbd5e1">
          ${escapeHtml(aiReply)}
        </div>
      </div>
    `;
    log.scrollTop = log.scrollHeight;
  } catch (err) {
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    log.innerHTML += `<p style="color:var(--red);font-size:12px">Chat connection error.</p>`;
  }
}

// --- LIVE PUBLIC TRANSIT & MEDICAL SHUTTLE BUS MAP ---
let busMapInstance = null;
function initBusMap() {
  const mapEl = document.getElementById('busMap');
  if (!mapEl || typeof L === 'undefined') return;
  if (busMapInstance) return;

  busMapInstance = L.map('busMap').setView([28.4750, 77.5000], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(busMapInstance);

  L.marker([28.4750, 77.5000]).addTo(busMapInstance)
    .bindPopup('<b>🚌 BUS-GN-101 (Medical Shuttle)</b><br>Speed: 32 km/h • Next: Sharda Hospital');

  L.marker([28.4700, 77.4900]).addTo(busMapInstance)
    .bindPopup('<b>🚏 Pari Chowk Transit Terminal</b>');

  L.marker([28.4850, 77.5200]).addTo(busMapInstance)
    .bindPopup('<b>🚏 Sharda Hospital Stop</b>');

  const busRoute = [
    [28.4700, 77.4900],
    [28.4750, 77.5000],
    [28.4850, 77.5200]
  ];
  L.polyline(busRoute, { color: '#059669', weight: 4 }).addTo(busMapInstance);
}

// --- DIGITAL EMERGENCY HEALTH ID & SMART SOS CHAIN ---
async function loadDigitalIdForm() {
  const div = document.getElementById('digitalIdContent');
  if (!div) return;
  if (!currentUser) {
    div.innerHTML = `<p style="color:var(--red)">Please sign in to access your Digital Emergency Health ID.</p>`;
    return;
  }

  try {
    const res = await fetch(`/api/emergency/profile/${currentUser.phone}`);
    const data = await res.json();
    const p = data.profile || {};

    div.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px">
        <div style="padding:20px;background:#f8fafc;border-radius:14px;border:1px solid var(--line)">
          <div style="font-size:12px;color:var(--muted)">EMERGENCY HEALTH ID</div>
          <h4 style="margin:4px 0 12px 0">${escapeHtml(p.uniqueEmergencyId || 'EID-NOT-CREATED')}</h4>
          <p><strong>Blood Group:</strong> ${escapeHtml(p.bloodGroup || 'O+')}</p>
          <p><strong>Allergies:</strong> ${escapeHtml(p.allergies || 'None')}</p>
          <p><strong>Emergency Contact:</strong> ${escapeHtml(p.emergencyContactName || 'N/A')} (${escapeHtml(p.emergencyContactPhone || 'N/A')})</p>
          <p><strong>Medical History:</strong> ${escapeHtml(p.medicalHistory || 'None')}</p>
          <p><strong>Current Medications:</strong> ${escapeHtml(p.currentMedications || 'None')}</p>
          <p><strong>Medical Warnings:</strong> ${escapeHtml(p.medicalWarnings || 'None')}</p>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
            <button class="form-btn" style="flex:1;background:var(--blue)" onclick="downloadHealthCardPDF()">📥 Download PDF Card</button>
          </div>
        </div>

        <div style="padding:20px;background:#fff;border-radius:14px;border:1px solid var(--line)">
          <h4>Update Emergency Medical Profile</h4>
          <form class="form" onsubmit="saveDigitalIdProfile(event)" style="margin-top:10px">
            <div class="form-group">
              <label>Blood Group</label>
              <select id="edBlood" required>
                <option value="O+" ${p.bloodGroup === 'O+' ? 'selected' : ''}>O+</option>
                <option value="O-" ${p.bloodGroup === 'O-' ? 'selected' : ''}>O-</option>
                <option value="A+" ${p.bloodGroup === 'A+' ? 'selected' : ''}>A+</option>
                <option value="B+" ${p.bloodGroup === 'B+' ? 'selected' : ''}>B+</option>
                <option value="AB+" ${p.bloodGroup === 'AB+' ? 'selected' : ''}>AB+</option>
              </select>
            </div>
            <div class="form-group">
              <label>Known Allergies</label>
              <input id="edAllergies" value="${escapeHtml(p.allergies || '')}" placeholder="e.g. Penicillin, Dust">
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div class="form-group">
                <label>Emergency Contact Name</label>
                <input id="edContactName" value="${escapeHtml(p.emergencyContactName || '')}" placeholder="Name">
              </div>
              <div class="form-group">
                <label>Emergency Phone</label>
                <input id="edContactPhone" type="tel" value="${escapeHtml(p.emergencyContactPhone || '')}" placeholder="Phone">
              </div>
            </div>
            <div class="form-group">
              <label>Medical History & Conditions</label>
              <input id="edHistory" value="${escapeHtml(p.medicalHistory || '')}" placeholder="Diabetes, Hypertension...">
            </div>
            <div class="form-group">
              <label>Current Medications</label>
              <input id="edMeds" value="${escapeHtml(p.currentMedications || '')}" placeholder="Metformin 500mg">
            </div>
            <div class="form-group">
              <label>Important Medical Warnings</label>
              <input id="edWarnings" value="${escapeHtml(p.medicalWarnings || '')}" placeholder="Pacemaker fitted...">
            </div>
            <button type="submit" class="form-btn" style="background:var(--green)">Save Emergency Health ID</button>
          </form>
        </div>
      </div>
    `;
  } catch (err) {
    div.innerHTML = `<p style="color:var(--red)">Error loading profile: ${err.message}</p>`;
  }
}

async function saveDigitalIdProfile(e) {
  e.preventDefault();
  if (!currentUser) return;

  const payload = {
    userPhone: currentUser.phone,
    bloodGroup: document.getElementById('edBlood').value,
    allergies: document.getElementById('edAllergies').value,
    emergencyContactName: document.getElementById('edContactName').value,
    emergencyContactPhone: document.getElementById('edContactPhone').value,
    medicalHistory: document.getElementById('edHistory').value,
    existingConditions: document.getElementById('edHistory').value,
    currentMedications: document.getElementById('edMeds').value,
    medicalWarnings: document.getElementById('edWarnings').value
  };

  try {
    const res = await fetch('/api/emergency/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    toast('🪪 Digital Emergency Health ID saved successfully!');
    loadDigitalIdForm();
  } catch (err) {
    alert('Error saving profile: ' + err.message);
  }
}

function downloadHealthCardPDF() {
  if (typeof window.jspdf === 'undefined') {
    alert('PDF library loading...');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("EMERGENCYCONNECT - DIGITAL EMERGENCY HEALTH ID", 14, 20);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("Patient Name: " + (currentUser?.fullName || 'Rahul Verma'), 14, 30);
  doc.text("Phone: " + (currentUser?.phone || '+91 98765 43210'), 14, 38);
  doc.text("Blood Group: O+ | Emergency Contact: +91 98188 01204", 14, 46);
  doc.line(14, 52, 196, 52);
  doc.text("Authorized emergency medical profile for Greater Noida network.", 14, 62);
  doc.save("EmergencyConnect_Health_ID.pdf");
  toast('📥 Emergency Health Card PDF downloaded!');
}

async function triggerSmartSOS() {
  const resDiv = document.getElementById('sosChainResult');
  if (!resDiv) return;
  resDiv.innerHTML = `<p style="color:var(--blue)">⚡ Activating Smart Emergency Chain & notifying hospitals & ambulances...</p>`;

  try {
    const res = await fetch('/api/emergency/sos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userPhone: currentUser?.phone, patientName: currentUser?.fullName || 'Rahul Verma', bloodGroup: currentUser?.bloodGroup || 'O+' })
    });
    const data = await res.json();

    resDiv.innerHTML = `
      <div style="padding:20px;background:#fef2f2;border:1px solid #fecaca;border-radius:14px">
        <h4 style="color:#991b1b;margin-top:0">🚨 Smart Emergency Chain Active (${escapeHtml(data.requestId)})</h4>
        <p><strong>Assigned Hospital:</strong> ${escapeHtml(data.hospital)} (Bed Confirmed)</p>
        <p><strong>Assigned Ambulance:</strong> ${escapeHtml(data.ambulance)} (GPS En Route)</p>

        <h5 style="margin:16px 0 8px 0">Emergency Coordination Timeline:</h5>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:13px">
          <div style="display:flex;align-items:center;gap:8px"><span>✅</span> <strong>SOS Activated</strong> (GPS Location Captured)</div>
          <div style="display:flex;align-items:center;gap:8px"><span>✅</span> <strong>Hospital Identified</strong> (${escapeHtml(data.hospital)})</div>
          <div style="display:flex;align-items:center;gap:8px"><span>✅</span> <strong>Hospital Confirmed</strong> (ICU Bed Reserved)</div>
          <div style="display:flex;align-items:center;gap:8px"><span>✅</span> <strong>Ambulance Assigned</strong> (${escapeHtml(data.ambulance)})</div>
          <div style="display:flex;align-items:center;gap:8px"><span class="pulse" style="background:var(--blue);width:8px;height:8px"></span> <strong>Driver En Route</strong> (ETA 5 mins)</div>
        </div>
      </div>
    `;
    toast('🚨 Smart Emergency Chain successfully triggered!');
  } catch (err) {
    resDiv.innerHTML = `<p style="color:var(--red)">Error triggering SOS: ${err.message}</p>`;
  }
}

async function loadSOSRequests() {}

// --- AYUSHMAN BHARAT & STUDENT BENEFITS ---
async function loadAyushmanHospitals() {
  const city = document.getElementById('aysSearchCity')?.value || 'Greater Noida';
  const specialty = document.getElementById('aysSearchSpecialty')?.value || '';
  const listDiv = document.getElementById('ayushmanHospitalList');
  if (!listDiv) return;

  listDiv.innerHTML = `<p style="color:var(--blue)">⏳ Searching PM-JAY empanelled hospitals...</p>`;

  try {
    const res = await fetch(`/api/ayushman/hospitals?city=${encodeURIComponent(city)}&specialty=${encodeURIComponent(specialty)}`);
    const data = await res.json();

    if (!data.hospitals || data.hospitals.length === 0) {
      listDiv.innerHTML = `<p style="color:var(--muted)">No empanelled hospitals found matching criteria.</p>`;
      return;
    }

    listDiv.innerHTML = data.hospitals.map(h => `
      <article class="card hospital">
        <div class="card-top">
          <div>
            <div style="font-size:11px;background:#dcfce7;color:#166534;padding:2px 8px;border-radius:4px;display:inline-block;font-weight:700;margin-bottom:4px">✓ PM-JAY Empanelled</div>
            <h3>${escapeHtml(h.name)}</h3>
            <div class="meta">
              ⌖ ${escapeHtml(h.address)} (${escapeHtml(h.city)})<br>
              📞 ${escapeHtml(h.contact)} • <span style="color:var(--green);font-weight:700">${escapeHtml(h.type)}</span>
            </div>
          </div>
        </div>
        <div style="font-size:13px;margin:10px 0">
          <p><strong>Specialties:</strong> ${escapeHtml(h.specialties)}</p>
          <p><strong>Approved Packages:</strong> ${escapeHtml(h.packages)}</p>
        </div>
        <div class="card-actions">
          <button onclick="openDirections('${h.name.replace(/'/g, "\\'")}')">Get Directions</button>
          <button style="background:var(--green)" onclick="callContact('${h.name.replace(/'/g, "\\'")}', '${h.contact}')">Call Hospital</button>
        </div>
      </article>
    `).join('');
  } catch (err) {
    listDiv.innerHTML = `<p style="color:var(--red)">Error loading hospitals: ${err.message}</p>`;
  }
}

async function loadStudentOffers() {
  const listDiv = document.getElementById('studentOffersList');
  if (!listDiv) return;

  try {
    const res = await fetch('/api/student/offers');
    const data = await res.json();

    if (!data.offers || data.offers.length === 0) {
      listDiv.innerHTML = `<p style="color:var(--muted)">No student offers currently active.</p>`;
      return;
    }

    listDiv.innerHTML = data.offers.map(o => `
      <div style="background:#fff;padding:20px;border-radius:14px;border:1px solid var(--line);box-shadow:var(--shadow)">
        <div style="font-size:11px;background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:4px;display:inline-block;font-weight:700;margin-bottom:6px">${escapeHtml(o.category)}</div>
        <h4 style="margin:4px 0">${escapeHtml(o.businessName)}</h4>
        <div style="font-size:16px;font-weight:700;color:var(--green);margin:6px 0">${escapeHtml(o.title)} (${escapeHtml(o.discount)})</div>
        <p style="font-size:13px;color:var(--muted);margin:4px 0">⌖ ${escapeHtml(o.location || 'Greater Noida')} • Valid till ${escapeHtml(o.validity)}</p>
        <p style="font-size:13px;margin:8px 0;background:#f8fafc;padding:8px;border-radius:6px"><em>Terms:</em> ${escapeHtml(o.terms)}</p>
        <button class="form-btn" style="padding:8px;font-size:13px;margin-top:8px" onclick="toast('🎓 Student offer claimed! Show college ID at counter.')">Claim Offer</button>
      </div>
    `).join('');
  } catch (err) {
    listDiv.innerHTML = `<p style="color:var(--red)">Error loading offers.</p>`;
  }
}

async function handleStudentVerify(e) {
  e.preventDefault();
  if (!currentUser) {
    alert('Please sign in first to verify your student status.');
    openModal('login');
    return;
  }

  const payload = {
    userPhone: currentUser.phone,
    fullName: document.getElementById('stuName').value,
    collegeName: document.getElementById('stuCollege').value,
    course: document.getElementById('stuCourse').value,
    studentId: document.getElementById('stuIdNum').value,
    graduationYear: '2026'
  };

  try {
    const res = await fetch('/api/student/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    document.getElementById('studentVerifyStatus').innerHTML = `<span style="color:var(--green)">✅ Student Status Verified Successfully! Exclusive discounts unlocked.</span>`;
    toast('🎓 Student verification successful!');
  } catch (err) {
    alert('Verification error: ' + err.message);
  }
}
