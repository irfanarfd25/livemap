/**
 * LiveMap — server realtime
 * Express (serve file statis) + Socket.IO (broadcast lokasi).
 * Penyimpanan in-memory: data hilang saat server restart.
 */

const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const PORT = process.env.PORT || 3000;

// ---- Penyimpanan in-memory ----
// key: socket.id -> { name, lat, lng, updatedAt }
const users = new Map();

app.use(express.static(path.join(__dirname, 'public')));

// Health check (berguna untuk platform hosting)
app.get('/health', (_req, res) => res.json({ ok: true, online: users.size }));

// Kirim daftar user aktif (yang sudah punya lokasi) ke semua client
function broadcastUsers() {
  const list = [];
  for (const [id, u] of users) {
    if (u.name && typeof u.lat === 'number' && typeof u.lng === 'number') {
      list.push({ id, name: u.name, lat: u.lat, lng: u.lng, updatedAt: u.updatedAt });
    }
  }
  io.emit('users', list);
}

function sanitizeName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/[<>]/g, '').slice(0, 24);
}

io.on('connection', (socket) => {
  // Client mendaftarkan nama sebelum berbagi lokasi
  socket.on('register', (payload, ack) => {
    const name = sanitizeName(payload && payload.name);
    if (!name) {
      if (typeof ack === 'function') ack({ ok: false, error: 'Nama tidak valid.' });
      return;
    }
    users.set(socket.id, { name, lat: null, lng: null, updatedAt: Date.now() });
    if (typeof ack === 'function') ack({ ok: true, id: socket.id });
    broadcastUsers();
  });

  // Update lokasi realtime (hanya diterima jika sudah terdaftar)
  socket.on('location', (payload) => {
    const u = users.get(socket.id);
    if (!u || !u.name) return; // wajib daftar dulu
    const lat = Number(payload && payload.lat);
    const lng = Number(payload && payload.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return;
    u.lat = lat;
    u.lng = lng;
    u.updatedAt = Date.now();
    broadcastUsers();
  });

  socket.on('disconnect', () => {
    users.delete(socket.id);
    broadcastUsers();
  });
});

server.listen(PORT, () => {
  console.log(`LiveMap berjalan di http://localhost:${PORT}`);
});
