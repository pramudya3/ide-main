-- Pengetatan akses demi hak hapus data pengguna.
-- children dan play_history sudah memakai policy FOR ALL berbasis auth.uid() = user_id,
-- sehingga penghapusan mandiri sudah tercakup tanpa policy tambahan.

-- 1. Cabut baca publik profil, batasi ke pemilik akun
DROP POLICY IF EXISTS "Public read profiles" ON public.profiles;
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);

-- 2. Izinkan pengguna menghapus profil cloud miliknya sendiri
CREATE POLICY "Users can delete own profile" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- 3. Izinkan pengguna menghapus riwayat pembayaran miliknya sendiri
CREATE POLICY "Users can delete own payments" ON public.payments FOR DELETE USING (auth.uid() = user_id);
