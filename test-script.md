# Test Script untuk packEZ

## Persiapan
1. Pastikan aplikasi sudah berjalan:
   ```bash
   npm run dev
   # atau
   ./start.sh
   ```

2. Buka browser ke http://localhost:3000

## Test Case 1: Login & Authentication
- [ ] Buka halaman login
- [ ] Login sebagai admin (admin / adminpackEZ)
- [ ] Verifikasi redirect ke dashboard admin
- [ ] Logout dan login sebagai kurir (kurir / kurirpackEZ)
- [ ] Verifikasi redirect ke dashboard kurir

## Test Case 2: Admin Dashboard
- [ ] Login sebagai admin
- [ ] Lihat statistik di dashboard
- [ ] Verifikasi data menampilkan dengan benar
- [ ] Cek chart dan grafik

## Test Case 3: Manajemen Karung (Admin)
- [ ] Buka halaman Karung
- [ ] Tambah karung baru
- [ ] Edit karung yang ada
- [ ] Hapus karung
- [ ] Test filter dan pencarian

## Test Case 4: Manajemen Paket (Admin)
- [ ] Buka halaman Paket
- [ ] Tambah paket baru
- [ ] Edit paket yang ada
- [ ] Hapus paket
- [ ] Test filter dan pencarian

## Test Case 5: Monitoring (Admin)
- [ ] Buka halaman Monitoring
- [ ] Ubah periode waktu (7 hari, 30 hari, 90 hari)
- [ ] Ubah jenis chart (bar, line)
- [ ] Verifikasi data chart update
- [ ] Cek chart regional performance

## Test Case 6: Kurir Dashboard
- [ ] Login sebagai kurir
- [ ] Lihat karung yang ditugaskan
- [ ] Verifikasi statistik kurir

## Test Case 7: Detail Karung (Kurir)
- [ ] Buka detail karung
- [ ] Test pencarian paket
- [ ] Test filter status
- [ ] Test sorting (terlama/terbaru)
- [ ] Tandai paket sebagai terkirim
- [ ] Verifikasi status berubah

## Test Case 8: Responsive Design
- [ ] Test di desktop (1920x1080)
- [ ] Test di tablet (768x1024)
- [ ] Test di mobile (375x667)
- [ ] Verifikasi semua fitur masih berfungsi

## Test Case 9: Data Persistence
- [ ] Refresh halaman
- [ ] Verifikasi data tersimpan
- [ ] Logout dan login kembali
- [ ] Verifikasi data masih ada

## Test Case 10: Error Handling
- [ ] Test login dengan kredensial salah
- [ ] Test form validation
- [ ] Test delete confirmation
- [ ] Test network error (matikan backend)

## Expected Results
- Semua fitur berfungsi dengan baik
- UI responsive di semua device
- Data tersimpan dengan benar
- Error handling bekerja
- Performance baik (loading cepat)

## Notes
- Jika ada error, cek console browser
- Pastikan backend JSON Server berjalan
- Data dummy sudah tersedia di localStorage