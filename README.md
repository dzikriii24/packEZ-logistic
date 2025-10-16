# packEZ - Logistics Management System

Sistem manajemen logistik modern yang dibangun dengan React, Vite, dan Tailwind CSS. Aplikasi ini dirancang untuk mengelola pengiriman paket dengan fitur lengkap untuk admin dan kurir.

## 🚀 Fitur Utama

### Untuk Admin
- **Dashboard Analytics** - Ringkasan statistik pengiriman dan performa sistem
- **Manajemen Karung** - CRUD karung pengiriman dengan jadwal dan wilayah
- **Manajemen Paket** - CRUD paket dengan tracking status
- **Monitoring Real-time** - Chart dan grafik performa pengiriman
- **Manajemen User & Wilayah** - Kelola kurir dan daerah pengiriman

### Untuk Kurir
- **Dashboard Kurir** - Ringkasan tugas pengiriman harian
- **Detail Karung** - Lihat dan kelola paket dalam karung
- **Update Status** - Tandai paket sebagai terkirim
- **Pencarian & Filter** - Cari paket berdasarkan nama, alamat, atau status

## 🛠️ Teknologi yang Digunakan

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Backend**: JSON Server (opsional)

## 📦 Instalasi

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd packez-logistics
```

### 2. Install Dependencies
```bash
npm install
# atau
yarn install
```

### 3. Jalankan Aplikasi

#### Frontend Only (Menggunakan localStorage)
```bash
npm run dev
# atau
yarn dev
```

#### Frontend + Backend (JSON Server)
```bash
npm run backend:dev
# atau
yarn backend:dev
```

Aplikasi akan berjalan di:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🔐 Akun Test

### Admin
- **Username**: `admin`
- **Password**: `adminpackEZ`

### Kurir
- **Username**: `kurir`
- **Password**: `kurirpackEZ`

## 📱 Cara Penggunaan

### Login sebagai Admin
1. Buka http://localhost:3000
2. Login dengan akun admin
3. Akses fitur:
   - Dashboard: Lihat statistik keseluruhan
   - Karung: Kelola karung pengiriman
   - Paket: Kelola paket individual
   - Monitoring: Lihat chart dan analytics

### Login sebagai Kurir
1. Login dengan akun kurir
2. Akses fitur:
   - Dashboard: Lihat karung yang ditugaskan
   - Detail Karung: Kelola paket dalam karung
   - Update Status: Tandai paket sebagai terkirim

### Alur Kerja Kurir
1. **Lihat Dashboard** - Cek karung yang dijadwalkan hari ini
2. **Pilih Karung** - Klik "Lihat Detail" pada karung
3. **Kelola Paket** - Gunakan filter dan pencarian untuk menemukan paket
4. **Update Status** - Klik "Selesai" untuk menandai paket terkirim
5. **Filter & Sort** - Urutkan paket dari yang terlama untuk prioritas

## 🗂️ Struktur Proyek

```
packez-logistics/
├── src/
│   ├── components/
│   │   ├── ui/                 # Komponen UI dasar (shadcn/ui)
│   │   ├── forms/              # Form components
│   │   └── shared/             # Komponen shared (Header, Sidebar, Layout)
│   ├── pages/
│   │   ├── auth/               # Halaman login
│   │   ├── admin/              # Halaman admin
│   │   └── kurir/              # Halaman kurir
│   ├── stores/                 # Zustand stores
│   ├── types/                  # TypeScript types
│   ├── lib/                    # Utility functions
│   └── hooks/                  # Custom hooks
├── backend/
│   └── db.json                 # Database JSON Server
├── public/                     # Static assets
└── README.md
```

## 🎨 Tema & Desain

- **Palet Warna**: Putih dasar dengan aksen merah (#EF4444) dan oranye (#FB923C)
- **Design System**: shadcn/ui components
- **Responsive**: Mobile-first design
- **Icons**: Lucide React
- **Charts**: Recharts untuk visualisasi data

## 📊 Data Model

### Paket
- `id`: Unique identifier
- `namaPaket`: Nama barang
- `namaPenerima`: Nama penerima
- `alamat`: Alamat lengkap
- `status`: pending | intransit | delivered
- `tanggalTambah`: Timestamp penambahan
- `catatan`: Catatan tambahan
- `barcode`: Kode barcode
- `scanTimestamp`: Waktu scan (jika terkirim)

### Karung
- `id`: Unique identifier
- `namaKarung`: Nama karung
- `wilayah`: Daerah pengiriman
- `jumlahPaket`: Total paket dalam karung
- `kurirTerpilih`: ID kurir yang ditugaskan
- `jadwalPengiriman`: Waktu pengiriman
- `statusKarung`: draft | ready | intransit | completed
- `catatan`: Catatan tambahan
- `paketIds`: Array ID paket dalam karung

## 🔧 Scripts

```bash
# Development
npm run dev                 # Jalankan frontend
npm run backend            # Jalankan JSON Server
npm run backend:dev        # Jalankan keduanya

# Build
npm run build              # Build production
npm run preview            # Preview build

# Linting
npm run lint               # ESLint check
```

## 🚀 Deployment

### Build untuk Production
```bash
npm run build
```

File build akan tersedia di folder `dist/` dan siap untuk di-deploy ke hosting seperti Vercel, Netlify, atau server lainnya.

### Environment Variables
Untuk production, buat file `.env`:
```env
VITE_API_URL=http://your-api-url.com
```

## 🧪 Testing Manual

### Test Case 1: Login & Navigation
1. Buka aplikasi
2. Login sebagai admin
3. Verifikasi redirect ke dashboard admin
4. Logout dan login sebagai kurir
5. Verifikasi redirect ke dashboard kurir

### Test Case 2: Admin CRUD
1. Login sebagai admin
2. Tambah karung baru
3. Edit karung yang ada
4. Tambah paket baru
5. Assign paket ke karung
6. Hapus paket/karung

### Test Case 3: Kurir Workflow
1. Login sebagai kurir
2. Lihat karung yang ditugaskan
3. Buka detail karung
4. Cari paket dengan filter
5. Tandai paket sebagai terkirim
6. Verifikasi status berubah

### Test Case 4: Monitoring
1. Login sebagai admin
2. Buka halaman monitoring
3. Ubah periode waktu
4. Verifikasi chart update
5. Cek statistik regional

## 🐛 Troubleshooting

### Common Issues

1. **Port sudah digunakan**
   ```bash
   # Ganti port
   npm run dev -- --port 3001
   ```

2. **Dependencies error**
   ```bash
   # Clear cache dan reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build error**
   ```bash
   # Check TypeScript errors
   npm run build
   ```

## 📈 Roadmap

- [ ] Real-time notifications
- [ ] Mobile app (React Native)
- [ ] Barcode scanner integration
- [ ] GPS tracking
- [ ] Email/SMS notifications
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] API integration dengan backend real

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

Jika mengalami masalah atau memiliki pertanyaan:
- Buat issue di GitHub
- Email: support@packez.com
- Dokumentasi: [Link ke docs]

---

**packEZ** - Simplifying Logistics Management 🚚📦