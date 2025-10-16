import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { KarungState, Karung } from '@/types';
import { generateId } from '@/lib/utils';

const dummyKarungs: Karung[] = [
  {
    id: 'krg-001',
    namaKarung: 'Karung Bandung Utara #1',
    wilayah: 'Bandung Utara',
    jumlahPaket: 3,
    kurirTerpilih: 'kurir',
    jadwalPengiriman: '2024-01-17T08:00:00Z',
    statusKarung: 'ready',
    catatan: 'Prioritas tinggi - barang elektronik',
    fotoKarung: '/images/karung-1.jpg',
    paketIds: ['pkt-001', 'pkt-004', 'pkt-007']
  },
  {
    id: 'krg-002',
    namaKarung: 'Karung Bandung Tengah #1',
    wilayah: 'Bandung Tengah',
    jumlahPaket: 2,
    kurirTerpilih: 'kurir',
    jadwalPengiriman: '2024-01-17T10:00:00Z',
    statusKarung: 'intransit',
    catatan: 'Pengiriman reguler',
    fotoKarung: '/images/karung-2.jpg',
    paketIds: ['pkt-002', 'pkt-005']
  },
  {
    id: 'krg-003',
    namaKarung: 'Karung Bandung Selatan #1',
    wilayah: 'Bandung Selatan',
    jumlahPaket: 3,
    kurirTerpilih: 'kurir',
    jadwalPengiriman: '2024-01-16T14:00:00Z',
    statusKarung: 'completed',
    catatan: 'Sudah selesai dikirim',
    fotoKarung: '/images/karung-3.jpg',
    paketIds: ['pkt-003', 'pkt-006', 'pkt-008']
  }
];

export const useKarungStore = create<KarungState>()(
  persist(
    (set, get) => ({
      karungs: dummyKarungs,

      addKarung: (karungData) => {
        const newKarung: Karung = {
          ...karungData,
          id: generateId()
        };
        
        set((state) => ({
          karungs: [...state.karungs, newKarung]
        }));
      },

      updateKarung: (id, updates) => {
        set((state) => ({
          karungs: state.karungs.map(karung =>
            karung.id === id ? { ...karung, ...updates } : karung
          )
        }));
      },

      deleteKarung: (id) => {
        set((state) => ({
          karungs: state.karungs.filter(karung => karung.id !== id)
        }));
      },

      getKarungById: (id) => {
        return get().karungs.find(karung => karung.id === id);
      },

      getKarungsByKurir: (kurirId) => {
        return get().karungs.filter(karung => karung.kurirTerpilih === kurirId);
      }
    }),
    {
      name: 'karung-storage'
    }
  )
);