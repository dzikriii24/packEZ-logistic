export interface User {
  id: string;
  name: string;
  role: 'admin' | 'kurir';
  contact: string;
}

export interface Region {
  id: string;
  nama: string;
}

export interface Paket {
  id: string;
  namaPaket: string;
  namaPenerima: string;
  alamat: string;
  foto?: string;
  status: 'pending' | 'intransit' | 'delivered';
  tanggalTambah: string; // ISO string
  catatan?: string;
  barcode?: string;
  scanTimestamp?: string;
}

export interface Karung {
  id: string;
  namaKarung: string;
  wilayah: string;
  jumlahPaket: number;
  kurirTerpilih: string; // User ID
  jadwalPengiriman: string; // ISO string
  statusKarung: 'draft' | 'ready' | 'intransit' | 'completed';
  catatan?: string;
  fotoKarung?: string;
  paketIds: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export interface PaketState {
  pakets: Paket[];
  addPaket: (paket: Omit<Paket, 'id'>) => void;
  updatePaket: (id: string, updates: Partial<Paket>) => void;
  deletePaket: (id: string) => void;
  getPaketById: (id: string) => Paket | undefined;
  getPaketsByKarung: (karungId: string) => Paket[];
  markAsDelivered: (id: string) => void;
}

export interface KarungState {
  karungs: Karung[];
  addKarung: (karung: Omit<Karung, 'id'>) => void;
  updateKarung: (id: string, updates: Partial<Karung>) => void;
  deleteKarung: (id: string) => void;
  getKarungById: (id: string) => Karung | undefined;
  getKarungsByKurir: (kurirId: string) => Karung[];
}

export interface UserState {
  users: User[];
  regions: Region[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUserById: (id: string) => User | undefined;
  addRegion: (region: Omit<Region, 'id'>) => void;
  updateRegion: (id: string, updates: Partial<Region>) => void;
  deleteRegion: (id: string) => void;
}