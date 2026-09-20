# Hari Ini Main Apa?

PWA untuk orang tua — satu ide bermain setiap hari untuk anak 6–24 bulan, dari benda di rumah.

## Run

```bash
npm i
npm run dev
```

## Test & build

```bash
npm test        # vitest
npm run build   # vite + PWA
```

## Struktur

- `src/data/activities.js` — 21 aktivitas + bucket umur (6–24 bulan)
- `src/lib/` — storage (localStorage + backup), rekomendasi deterministik harian, router
- `src/views/` — onboarding, home, detail aktivitas, progress (Play Garden), profil
- `src/components/layout.js` — shell + bottom nav (Lucide)

## Catatan MVP

- Data hanya di perangkat (localStorage), backup via Export/Import JSON di Profil.
- Rekomendasi harian deterministik; tombol "Ide lain?" sampai opsi hari itu habis.
- Share teks ke WhatsApp (Web Share API, fallback `wa.me`). Domain share masih placeholder (`mainapa.web.app`).