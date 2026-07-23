# CyberLink - Deeplink Generator & Analytics Dashboard (Vercel Native)

CyberLink adalah aplikasi **Deeplink Generator** modern dengan **Analytics Dashboard**, **Single-User Admin Access**, **Smart User-Agent Device Router**, **UTM Builder**, dan **QR Code Studio**, yang siap di-deploy langsung ke **Vercel**.

---

## ⚡ Fitur Utama

1. **Dynamic Smart Redirection Engine (`/l/[slug]`)**:
   - Deteksi otomatis perangkat pengguna (iOS, Android, Desktop).
   - Pengalihan ke Custom App Scheme (`myapp://`), App Store, Play Store, atau Web Fallback.
   - Timer otomatis untuk menguji fallback jika aplikasi belum terpasang di HP.
   - Preservasi query string & UTM Parameters (`utm_source`, `utm_medium`, `utm_campaign`).
2. **Interactive Analytics Dashboard**:
   - Grafik total klik & statistik per-perangkat (iOS vs Android vs Desktop).
   - Real-time Click Stream Log (Waktu, Perangkat, Slug, IP, User-Agent).
3. **Single-User Admin Security**:
   - Akses dashboard diproteksi password tunggal dengan HTTP-only secure session cookie.
   - Konfigurasi password lewat environment variable `ADMIN_PASSWORD` (Default: `admin123`).
4. **Live Device Routing Emulator**:
   - Emulator visual HP & browser di dalam dashboard untuk menguji simulasi alur rute iOS, Android, dan Desktop secara langsung tanpa membuka HP.
5. **QR Code Studio**:
   - Kustomisasi warna QR Code secara langsung dan fitur ekspor PNG resolusi tinggi.
6. **Anti-AI-Slop Obsidian Design**:
   - Menggunakan Obsidian Dark Theme dengan aksen neon (`#00f2fe`, `#7928ca`, `#ff0080`), glassmorphic panels, tipografi *Space Grotesk* dan *JetBrains Mono*, serta micro-animations yang halus.

---

## 🚀 Cara Menjalankan Secara Lokal

```bash
# 1. Masuk ke direktori project
cd C:\Users\xyclo\.gemini\antigravity\scratch\deeplink-generator

# 2. Install dependencies
npm install

# 3. Jalankan server pengembang
npm run dev
```

Buka `http://localhost:3000` di browser Anda.

---

## 🌐 Cara Deploy Langsung ke Vercel

### Metode 1: Menggunakan Vercel CLI (Satu Perintah)
```bash
npx vercel --prod
```

### Metode 2: Hubungkan ke GitHub & Import ke Vercel
1. Push project ini ke repository GitHub Anda.
2. Buka dashboard [Vercel](https://vercel.com/new).
3. Klik **Import Repository**, lalu klik **Deploy**.
4. (Opsional) Tambahkan Environment Variable di Vercel:
   - `ADMIN_PASSWORD`: Password admin pilihan Anda (Contoh: `supersecret2026`).
