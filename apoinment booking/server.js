require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/appointmentdb';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ─── Mongoose Schemas ────────────────────────────────────────────────────────

const serviceSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String },
  duration:    { type: Number, required: true }, // in minutes
  price:       { type: Number, required: true },
  icon:        { type: String },
  color:       { type: String }
});

const staffSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  role:       { type: String, required: true },
  bio:        { type: String },
  avatar:     { type: String },
  services:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
  workingHours: {
    start: { type: String, default: '09:00' },
    end:   { type: String, default: '17:00' }
  },
  daysOff: [{ type: Number }] // 0=Sun, 6=Sat
});

const appointmentSchema = new mongoose.Schema({
  confirmationCode: { type: String, unique: true },
  client: {
    name:  { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String }
  },
  service:  { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  staff:    { type: mongoose.Schema.Types.ObjectId, ref: 'Staff',   required: true },
  date:     { type: String, required: true },  // YYYY-MM-DD
  time:     { type: String, required: true },  // HH:MM
  status:   { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'confirmed' },
  notes:    { type: String },
  createdAt:{ type: Date, default: Date.now }
});

const Service     = mongoose.model('Service',     serviceSchema);
const Staff       = mongoose.model('Staff',       staffSchema);
const Appointment = mongoose.model('Appointment', appointmentSchema);

// ─── Seed Data ───────────────────────────────────────────────────────────────

async function seedDatabase() {
  const serviceCount = await Service.countDocuments();
  if (serviceCount > 0) return;

  console.log('🌱 Seeding database...');

  const services = await Service.insertMany([
    { name: 'General Consultation', description: 'Comprehensive health assessment and advice', duration: 30, price: 80,  icon: '🩺', color: '#4A90D9' },
    { name: 'Deep Tissue Massage',   description: 'Therapeutic massage targeting deep muscle layers', duration: 60, price: 120, icon: '💆', color: '#7B68EE' },
    { name: 'Dental Checkup',        description: 'Full dental examination and cleaning',        duration: 45, price: 95,  icon: '🦷', color: '#50C878' },
    { name: 'Eye Examination',       description: 'Comprehensive vision and eye health testing',  duration: 40, price: 85,  icon: '👁️', color: '#FF8C42' },
    { name: 'Nutrition Counseling',  description: 'Personalized diet and wellness planning',      duration: 50, price: 100, icon: '🥗', color: '#FF6B6B' },
    { name: 'Physical Therapy',      description: 'Rehabilitation and movement improvement',      duration: 60, price: 130, icon: '🏃', color: '#20B2AA' }
  ]);

  await Staff.insertMany([
    {
      name: 'Dr. Sarah Chen',
      role: 'General Practitioner',
      bio: '15 years of experience in family medicine',
      avatar: 'SC',
      services: [services[0]._id, services[4]._id],
      workingHours: { start: '09:00', end: '17:00' },
      daysOff: [0, 6]
    },
    {
      name: 'Dr. James Okafor',
      role: 'Wellness & Massage Therapist',
      bio: 'Certified in multiple therapeutic techniques',
      avatar: 'JO',
      services: [services[1]._id],
      workingHours: { start: '10:00', end: '18:00' },
      daysOff: [0, 1]
    },
    {
      name: 'Dr. Maria Rossi',
      role: 'Dentist',
      bio: 'Specialist in cosmetic and family dentistry',
      avatar: 'MR',
      services: [services[2]._id],
      workingHours: { start: '08:00', end: '16:00' },
      daysOff: [0, 6]
    },
    {
      name: 'Dr. Liam Park',
      role: 'Optometrist',
      bio: 'Expert in vision correction and eye diseases',
      avatar: 'LP',
      services: [services[3]._id],
      workingHours: { start: '09:00', end: '17:00' },
      daysOff: [0, 6]
    },
    {
      name: 'Dr. Anika Patel',
      role: 'Physiotherapist',
      bio: '10 years specializing in sports rehabilitation',
      avatar: 'AP',
      services: [services[5]._id, services[0]._id],
      workingHours: { start: '07:00', end: '15:00' },
      daysOff: [0, 6]
    }
  ]);

  console.log('✅ Database seeded!');
}

// ─── Helper: Generate Confirmation Code ──────────────────────────────────────

function genCode() {
  return 'APT-' + Math.random().toString(36).toUpperCase().slice(2, 8);
}

// ─── Helper: Generate Time Slots ─────────────────────────────────────────────

function generateTimeSlots(start, end, durationMins) {
  const slots = [];
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let current = sh * 60 + sm;
  const endMin = eh * 60 + em;
  while (current + durationMins <= endMin) {
    const h = String(Math.floor(current / 60)).padStart(2, '0');
    const m = String(current % 60).padStart(2, '0');
    slots.push(`${h}:${m}`);
    current += durationMins;
  }
  return slots;
}

// ─── Routes ──────────────────────────────────────────────────────────────────

// GET /api/services
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/staff?serviceId=...
app.get('/api/staff', async (req, res) => {
  try {
    const { serviceId } = req.query;
    const filter = serviceId ? { services: serviceId } : {};
    const staff = await Staff.find(filter).populate('services');
    res.json(staff);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/slots?staffId=...&serviceId=...&date=YYYY-MM-DD
app.get('/api/slots', async (req, res) => {
  try {
    const { staffId, serviceId, date } = req.query;
    if (!staffId || !serviceId || !date) return res.status(400).json({ error: 'staffId, serviceId, and date are required' });

    const staff   = await Staff.findById(staffId);
    const service = await Service.findById(serviceId);
    if (!staff || !service) return res.status(404).json({ error: 'Staff or service not found' });

    const dayOfWeek = new Date(date + 'T00:00:00').getDay();
    if (staff.daysOff.includes(dayOfWeek)) return res.json({ slots: [] });

    const allSlots = generateTimeSlots(staff.workingHours.start, staff.workingHours.end, service.duration);

    // Find booked slots for this staff/date
    const booked = await Appointment.find({ staff: staffId, date, status: { $ne: 'cancelled' } }).select('time');
    const bookedTimes = new Set(booked.map(a => a.time));

    // Filter out past slots if date is today
    const today = new Date().toISOString().slice(0, 10);
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();

    const available = allSlots.filter(slot => {
      if (bookedTimes.has(slot)) return false;
      if (date === today) {
        const [h, m] = slot.split(':').map(Number);
        if (h * 60 + m <= nowMin + 30) return false;
      }
      return true;
    });

    res.json({ slots: available });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/appointments
app.post('/api/appointments', async (req, res) => {
  try {
    const { client, serviceId, staffId, date, time, notes } = req.body;
    if (!client?.name || !client?.email || !serviceId || !staffId || !date || !time) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check slot still available
    const conflict = await Appointment.findOne({ staff: staffId, date, time, status: { $ne: 'cancelled' } });
    if (conflict) return res.status(409).json({ error: 'This time slot is no longer available' });

    let code = genCode();
    while (await Appointment.findOne({ confirmationCode: code })) code = genCode();

    const appt = await Appointment.create({
      confirmationCode: code,
      client,
      service: serviceId,
      staff: staffId,
      date,
      time,
      notes
    });

    const populated = await appt.populate(['service', 'staff']);
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/appointments/:code  — look up by confirmation code OR email
app.get('/api/appointments/lookup', async (req, res) => {
  try {
    const { code, email } = req.query;
    const filter = {};
    if (code)  filter.confirmationCode = code.toUpperCase();
    if (email) filter['client.email']  = email.toLowerCase();
    if (!code && !email) return res.status(400).json({ error: 'Provide code or email' });

    const appts = await Appointment.find(filter).populate(['service', 'staff']).sort({ date: 1, time: 1 });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/appointments/:id/cancel
app.patch('/api/appointments/:id/cancel', async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    ).populate(['service', 'staff']);
    if (!appt) return res.status(404).json({ error: 'Appointment not found' });
    res.json(appt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/appointments  — admin: all appointments
app.get('/api/appointments', async (req, res) => {
  try {
    const { status, date } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (date)   filter.date   = date;
    const appts = await Appointment.find(filter).populate(['service', 'staff']).sort({ date: 1, time: 1 });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Catch-all: serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start ───────────────────────────────────────────────────────────────────

app.listen(PORT, async () => {
  await seedDatabase();
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
