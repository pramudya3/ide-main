# Design: Onboarding pilih range umur (bukan tanggal lahir)

Proyek: Hari Ini Main Apa? (MVP)

## 1. Ringkasan

Onboarding kini memilih **range umur** (6–9 / 9–12 / 12–18 / 18–24 bulan) alih-alih tanggal lahir. Logika app langsung memakai range ini sebagai bucket aktivitas — menentukan aktivitas mana yang cocok, sekaligus mempermudah user.

## 2. Mengapa

- User tidak perlu menghafal/mengisi tanggal; cukup tahu kira-kira umur anak.
- Bucket = range = persis dengan pemfilter umur aktivitas (`ageBuckets`), tidak ada kalkulasi bulan.
- Menghilangkan edge-case perhitungan bulan (belum tepat 6 bulan, dst).

## 3. Perubahan

### 3.1 Data child
`{ name, birthDate }` → `{ name, bucket }`.

- `bucket` salah satu dari `6-9`, `9-12`, `12-18`, `18-24`.
- Onboarding validasi: pilih nama (non-empty) + satu kartu range (wajib).

### 3.2 Hapus kalkulasi umur
`ageBucketFor` dan `computeAgeMonths` tidak terpakai lagi → hapus dari `src/data/activities.js` beserta tesnya di `activities.test.js`.

### 3.3 Tampilan umur jadi label range
- Home greeting: `Umur 9–12 bulan`.
- Profil: `9–12 bulan`.
- Cek bucket detail aktivitas (`src/views/activity.js`): `childBucket()` → langsung `getChild().bucket` (bukan turunan dari tanggal).

### 3.4 Backup
- Ekspor: child berisi `{ name, bucket }`.
- Import: validasi jadi `typeof data.child.name === 'string'` dan `typeof data.child.bucket === 'string'` serta `bucket` ada di salah satu nilai valid — kalau tidak → `{ ok:false, error }`.
- Versi backup tetap `1` (belum pernah dirilis, tidak perlu migrasi).

### 3.5 Tes
- `activities.test.js`: hapus blok `computeAgeMonths`/`ageBucketFor`; pertahankan tes aktivitas (id unik, langkah, eligible).
- `activity.view.test.js`: set child `{ name, bucket: '12-18' }` → `masuk-keluar` ter-render; `lihat-mainan-warna` (`6-9`) → null.
- `storage.test.js`: sesuaikan child fixture menjadi `{ name, bucket }`; tambah tes import menolak backup dengan `birthDate` (bucket tidak valid).

## 4. File tersentuh

- `src/views/onboarding.js` — form nama + kartu range umur; submit simpan `{ name, bucket }`.
- `src/data/activities.js` — hapus `ageBucketFor`, `computeAgeMonths`.
- `src/data/activities.test.js` — update.
- `src/views/home.js` — greeting `Umur X–Y bulan` dari bucket.
- `src/views/profile.js` — tampil bucket; `renderProfile` umur.
- `src/views/activity.js` — `childBucket()` = `getChild().bucket`.
- `src/lib/storage.js` — importBackupJSON validasi bucket.
- `src/lib/storage.test.js` — update fixtures/kasus baru.

## 5. Non-goal

- Tidak ada slider / kalender / konteks bulan eksak.
- Tidak ada migrasi backup lama (belum rilis).
- Aktivitas tetap di-keyed oleh bucket 6-9/9-12/12-18/18-24.