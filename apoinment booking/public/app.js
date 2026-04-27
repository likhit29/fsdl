/* ════════════════════════════════════════════════════════════════════════
   MERIDIAN — Frontend App JS
   ════════════════════════════════════════════════════════════════════════ */

const API = '';  // Same origin; change to 'http://localhost:3000' if needed

// ── State ──────────────────────────────────────────────────────────────────
const state = {
  step: 1,
  service: null,
  staff: null,
  date: null,
  time: null,
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth()
};

// ── DOM References ─────────────────────────────────────────────────────────
const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ══════════════════════════════════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════════════════════════════════

$$('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const view = btn.dataset.view;
    $$('.view').forEach(v => { v.classList.remove('active'); v.classList.add('hidden'); });
    const el = $(`view-${view}`);
    el.classList.remove('hidden'); el.classList.add('active');
    if (view === 'book') $('hero').style.display = '';
    else { $('hero').style.display = 'none'; $('mainContent').scrollIntoView({ behavior: 'smooth' }); }
  });
});

$('heroCtaBtn').addEventListener('click', () => {
  $('mainContent').scrollIntoView({ behavior: 'smooth' });
});

// ══════════════════════════════════════════════════════════════════════════
// STEP MANAGEMENT
// ══════════════════════════════════════════════════════════════════════════

function goToStep(n) {
  // Hide all steps
  for (let i = 1; i <= 4; i++) {
    const el = $(`step-${i}`);
    el.classList.toggle('hidden', i !== n);
  }
  // Update stepper UI
  $$('.step').forEach(s => {
    const sn = parseInt(s.dataset.step);
    s.classList.remove('active', 'done');
    if (sn === n) s.classList.add('active');
    else if (sn < n) s.classList.add('done');
  });
  state.step = n;
  $('mainContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ══════════════════════════════════════════════════════════════════════════
// STEP 1 — SERVICES
// ══════════════════════════════════════════════════════════════════════════

async function loadServices() {
  try {
    const res  = await fetch(`${API}/api/services`);
    const data = await res.json();
    const grid = $('servicesGrid');
    grid.innerHTML = '';

    data.forEach(svc => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <span class="service-icon">${svc.icon || '📋'}</span>
        <div class="service-name">${svc.name}</div>
        <div class="service-desc">${svc.description}</div>
        <div class="service-meta">
          <span class="service-duration">⏱ ${svc.duration} min</span>
          <span class="service-price">₹${svc.price}</span>
        </div>`;
      card.addEventListener('click', () => {
        $$('.service-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.service = svc;
        state.staff = null; // reset downstream
        state.date  = null;
        state.time  = null;
        $('step1Next').disabled = false;
      });
      grid.appendChild(card);
    });
  } catch (err) {
    showToast('Failed to load services. Is the server running?', 'error');
  }
}

$('step1Next').addEventListener('click', () => {
  if (!state.service) return;
  loadProviders();
  goToStep(2);
});

// ══════════════════════════════════════════════════════════════════════════
// STEP 2 — PROVIDERS
// ══════════════════════════════════════════════════════════════════════════

async function loadProviders() {
  const grid = $('providersGrid');
  grid.innerHTML = '<div class="spinner" style="margin:2rem auto;display:block"></div>';
  try {
    const res  = await fetch(`${API}/api/staff?serviceId=${state.service._id}`);
    const data = await res.json();
    grid.innerHTML = '';
    if (!data.length) { grid.innerHTML = '<p class="no-results">No providers available for this service.</p>'; return; }

    data.forEach(provider => {
      const card = document.createElement('div');
      card.className = 'provider-card';
      const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const offDays = provider.daysOff.map(d => days[d]).join(', ') || 'None';
      card.innerHTML = `
        <div class="provider-avatar">${provider.avatar}</div>
        <div class="provider-name">${provider.name}</div>
        <div class="provider-role">${provider.role}</div>
        <div class="provider-bio">${provider.bio}</div>
        <div class="provider-hours">Hours: ${provider.workingHours.start} – ${provider.workingHours.end}</div>`;
      card.addEventListener('click', () => {
        $$('.provider-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.staff = provider;
        state.date  = null;
        state.time  = null;
        $('step2Next').disabled = false;
      });
      grid.appendChild(card);
    });
  } catch (err) {
    showToast('Failed to load providers.', 'error');
  }
}

$('step2Back').addEventListener('click', () => goToStep(1));
$('step2Next').addEventListener('click', () => {
  if (!state.staff) return;
  renderCalendar();
  goToStep(3);
});

// ══════════════════════════════════════════════════════════════════════════
// STEP 3 — DATE & TIME
// ══════════════════════════════════════════════════════════════════════════

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function renderCalendar() {
  const { calYear, calMonth } = state;
  $('calMonthYear').textContent = `${MONTHS[calMonth]} ${calYear}`;
  const daysEl = $('calendarDays');
  daysEl.innerHTML = '';
  const today = new Date();
  today.setHours(0,0,0,0);
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  // Blank cells
  for (let i = 0; i < firstDay; i++) {
    const blank = document.createElement('div');
    blank.className = 'cal-day empty';
    daysEl.appendChild(blank);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dayEl = document.createElement('div');
    dayEl.className = 'cal-day';
    dayEl.textContent = d;
    const thisDate = new Date(calYear, calMonth, d);
    const dateStr  = `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;

    if (thisDate < today) {
      dayEl.classList.add('disabled');
    } else {
      if (thisDate.toDateString() === today.toDateString()) dayEl.classList.add('today');
      if (state.date === dateStr) dayEl.classList.add('selected');
      dayEl.addEventListener('click', () => {
        $$('.cal-day').forEach(el => el.classList.remove('selected'));
        dayEl.classList.add('selected');
        state.date = dateStr;
        state.time = null;
        $('step3Next').disabled = true;
        loadTimeSlots(dateStr);
      });
    }
    daysEl.appendChild(dayEl);
  }
}

$('calPrev').addEventListener('click', () => {
  state.calMonth--;
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  renderCalendar();
});
$('calNext').addEventListener('click', () => {
  state.calMonth++;
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  renderCalendar();
});

async function loadTimeSlots(dateStr) {
  const slotsGrid  = $('slotsGrid');
  const slotsLabel = $('slotsLabel');
  slotsGrid.innerHTML = '<div class="spinner" style="margin:1.5rem auto;display:block;grid-column:1/-1"></div>';
  slotsLabel.textContent = `Available times for ${formatDate(dateStr)}`;

  try {
    const res  = await fetch(`${API}/api/slots?staffId=${state.staff._id}&serviceId=${state.service._id}&date=${dateStr}`);
    const data = await res.json();
    slotsGrid.innerHTML = '';

    if (!data.slots.length) {
      slotsGrid.innerHTML = '<div class="slots-empty">No available times on this date.</div>';
      return;
    }

    data.slots.forEach(slot => {
      const btn = document.createElement('div');
      btn.className = 'slot-btn';
      btn.textContent = formatTime(slot);
      btn.addEventListener('click', () => {
        $$('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.time = slot;
        $('step3Next').disabled = false;
      });
      slotsGrid.appendChild(btn);
    });
  } catch (err) {
    slotsGrid.innerHTML = '<div class="slots-empty">Failed to load time slots.</div>';
  }
}

$('step3Back').addEventListener('click', () => goToStep(2));
$('step3Next').addEventListener('click', () => {
  if (!state.date || !state.time) return;
  renderBookingSummary();
  goToStep(4);
});

// ══════════════════════════════════════════════════════════════════════════
// STEP 4 — DETAILS & SUBMIT
// ══════════════════════════════════════════════════════════════════════════

function renderBookingSummary() {
  $('bookingSummaryCard').innerHTML = `
    <div class="summary-title">Booking Summary</div>
    <div class="summary-row">
      <div class="summary-key">Service</div>
      <div class="summary-val">${state.service.icon} ${state.service.name}</div>
    </div>
    <div class="summary-row">
      <div class="summary-key">Provider</div>
      <div class="summary-val">${state.staff.name}</div>
    </div>
    <div class="summary-row">
      <div class="summary-key">Date & Time</div>
      <div class="summary-val">${formatDate(state.date)}<br><span style="color:var(--gold)">${formatTime(state.time)}</span></div>
    </div>
    <div class="summary-row">
      <div class="summary-key">Duration</div>
      <div class="summary-val">${state.service.duration} minutes</div>
    </div>
    <div class="summary-row" style="border:none">
      <div class="summary-key">Total</div>
      <div class="summary-price">₹${state.service.price}</div>
    </div>`;
}

$('step4Back').addEventListener('click', () => goToStep(3));

$('submitBtn').addEventListener('click', async () => {
  const name  = $('clientName').value.trim();
  const email = $('clientEmail').value.trim();
  const phone = $('clientPhone').value.trim();
  const notes = $('clientNotes').value.trim();

  if (!name)  return showToast('Please enter your full name.', 'error');
  if (!email || !email.includes('@')) return showToast('Please enter a valid email.', 'error');

  const btn = $('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>';

  try {
    const res = await fetch(`${API}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: { name, email, phone },
        serviceId: state.service._id,
        staffId:   state.staff._id,
        date:      state.date,
        time:      state.time,
        notes
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Booking failed');

    showSuccessModal(data);
    resetBooking();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Confirm Booking ✦';
  }
});

// ══════════════════════════════════════════════════════════════════════════
// SUCCESS MODAL
// ══════════════════════════════════════════════════════════════════════════

function showSuccessModal(appt) {
  $('modalCode').textContent = appt.confirmationCode;
  $('modalDetails').innerHTML = `
    <div class="modal-detail-row"><span class="modal-detail-key">Service</span><span class="modal-detail-val">${appt.service.name}</span></div>
    <div class="modal-detail-row"><span class="modal-detail-key">Provider</span><span class="modal-detail-val">${appt.staff.name}</span></div>
    <div class="modal-detail-row"><span class="modal-detail-key">Date</span><span class="modal-detail-val">${formatDate(appt.date)}</span></div>
    <div class="modal-detail-row"><span class="modal-detail-key">Time</span><span class="modal-detail-val">${formatTime(appt.time)}</span></div>
    <div class="modal-detail-row"><span class="modal-detail-key">Client</span><span class="modal-detail-val">${appt.client.name}</span></div>`;
  $('successModal').classList.remove('hidden');
}

$('modalClose').addEventListener('click', () => {
  $('successModal').classList.add('hidden');
});

function resetBooking() {
  Object.assign(state, { service: null, staff: null, date: null, time: null,
    calYear: new Date().getFullYear(), calMonth: new Date().getMonth() });
  $('clientName').value = '';
  $('clientEmail').value = '';
  $('clientPhone').value = '';
  $('clientNotes').value = '';
  loadServices();
  goToStep(1);
}

// ══════════════════════════════════════════════════════════════════════════
// MANAGE — LOOKUP
// ══════════════════════════════════════════════════════════════════════════

$$('.lookup-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.lookup-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    $$('.lookup-panel').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
    const panel = $(`panel-${tab.dataset.tab}`);
    panel.classList.remove('hidden'); panel.classList.add('active');
  });
});

$('lookupByEmail').addEventListener('click', () => {
  const email = $('lookupEmail').value.trim();
  if (!email) return showToast('Enter your email.', 'error');
  fetchAppointments(`email=${encodeURIComponent(email)}`);
});
$('lookupByCode').addEventListener('click', () => {
  const code = $('lookupCode').value.trim();
  if (!code) return showToast('Enter a confirmation code.', 'error');
  fetchAppointments(`code=${encodeURIComponent(code)}`);
});

$('lookupEmail').addEventListener('keydown', e => { if (e.key === 'Enter') $('lookupByEmail').click(); });
$('lookupCode').addEventListener('keydown',  e => { if (e.key === 'Enter') $('lookupByCode').click(); });

async function fetchAppointments(query) {
  const list = $('appointmentsList');
  list.innerHTML = '<div class="spinner" style="margin:2rem auto;display:block"></div>';
  try {
    const res  = await fetch(`${API}/api/appointments/lookup?${query}`);
    const data = await res.json();
    renderAppointmentsList(data);
  } catch (err) {
    list.innerHTML = '<p class="no-results">Failed to load appointments.</p>';
  }
}

function renderAppointmentsList(appts) {
  const list = $('appointmentsList');
  list.innerHTML = '';

  if (!appts.length) {
    list.innerHTML = '<p class="no-results">No appointments found.</p>';
    return;
  }

  appts.forEach((appt, i) => {
    const card = document.createElement('div');
    card.className = 'appt-card';
    card.style.animationDelay = `${i * 0.06}s`;
    const canCancel = appt.status === 'confirmed' || appt.status === 'pending';

    card.innerHTML = `
      <div>
        <div class="appt-code">✦ ${appt.confirmationCode}</div>
        <div class="appt-service">${appt.service.name}</div>
        <div class="appt-info">
          <span>👤 ${appt.staff.name}</span>
          <span>📅 ${formatDate(appt.date)} at ${formatTime(appt.time)}</span>
          <span>⏱ ${appt.service.duration} min · ₹${appt.service.price}</span>
          ${appt.client?.name ? `<span>🙍 ${appt.client.name}</span>` : ''}
        </div>
      </div>
      <div class="appt-actions">
        <span class="appt-badge badge-${appt.status}">${appt.status}</span>
        ${canCancel ? `<button class="btn btn-danger" data-id="${appt._id}" onclick="cancelAppt(this)">Cancel</button>` : ''}
      </div>`;
    list.appendChild(card);
  });
}

window.cancelAppt = async function(btn) {
  if (!confirm('Are you sure you want to cancel this appointment?')) return;
  btn.disabled = true;
  btn.textContent = '...';
  try {
    const res  = await fetch(`${API}/api/appointments/${btn.dataset.id}/cancel`, { method: 'PATCH' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    showToast('Appointment cancelled.', 'success');
    // Refresh
    const emailVal = $('lookupEmail').value.trim();
    const codeVal  = $('lookupCode').value.trim();
    if (emailVal) fetchAppointments(`email=${encodeURIComponent(emailVal)}`);
    else if (codeVal) fetchAppointments(`code=${encodeURIComponent(codeVal)}`);
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
    btn.textContent = 'Cancel';
  }
};

// ══════════════════════════════════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════════════════════════════════

let toastTimer;
function showToast(msg, type = 'info') {
  const el = $('toast');
  el.textContent = msg;
  el.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3500);
}

// ══════════════════════════════════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════════════════════════════════

function formatDate(str) {
  const [y, m, d] = str.split('-');
  return new Date(+y, +m - 1, +d).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
}

function formatTime(str) {
  const [h, m] = str.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hr   = h % 12 || 12;
  return `${hr}:${String(m).padStart(2,'0')} ${ampm}`;
}

// ══════════════════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════════════════

loadServices();
