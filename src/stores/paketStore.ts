import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PaketState, Paket } from '@/types';
import { generateId } from '@/lib/utils';

const dummyPakets: Paket[] = [
  {
    id: 'pkt-001',
    namaPaket: 'Laptop Gaming',
    namaPenerima: 'Ahmad Fauzi',
    alamat: 'Jl. Merdeka No. 123, Bandung Utara',
    status: 'pending',
    tanggalTambah: '2024-01-15T08:30:00Z',
    catatan: 'Fragile, handle with care',
    barcode: 'PKT001'
  },
  {
    id: 'pkt-002',
    namaPaket: 'Sepatu Nike',
    namaPenerima: 'Siti Nurhaliza',
    alamat: 'Jl. Asia Afrika No. 45, Bandung Tengah',
    status: 'intransit',
    tanggalTambah: '2024-01-14T14:20:00Z',
    catatan: 'Size 42',
    barcode: 'PKT002'
  },
  {
    id: 'pkt-003',
    namaPaket: 'Buku Programming',
    namaPenerima: 'Budi Santoso',
    alamat: 'Jl. Diponegoro No. 67, Bandung Selatan',
    status: 'delivered',
    tanggalTambah: '2024-01-13T10:15:00Z',
    catatan: 'Educational materials',
    barcode: 'PKT003',
    scanTimestamp: '2024-01-16T09:30:00Z'
  },
  {
    id: 'pkt-004',
    namaPaket: 'Headphone Sony',
    namaPenerima: 'Dewi Sartika',
    alamat: 'Jl. Gatot Subroto No. 89, Bandung Utara',
    status: 'pending',
    tanggalTambah: '2024-01-16T11:45:00Z',
    catatan: 'Wireless headphone',
    barcode: 'PKT004'
  },
  {
    id: 'pkt-005',
    namaPaket: 'Smartphone Samsung',
    namaPenerima: 'Eko Prasetyo',
    alamat: 'Jl. Pahlawan No. 12, Bandung Tengah',
    status: 'intransit',
    tanggalTambah: '2024-01-15T16:30:00Z',
    catatan: 'Galaxy S24',
    barcode: 'PKT005'
  },
  {
    id: 'pkt-006',
    namaPaket: 'Kamera Canon',
    namaPenerima: 'Fitriani',
    alamat: 'Jl. Veteran No. 34, Bandung Selatan',
    status: 'delivered',
    tanggalTambah: '2024-01-12T13:20:00Z',
    catatan: 'DSLR Camera',
    barcode: 'PKT006',
    scanTimestamp: '2024-01-15T14:45:00Z'
  },
  {
    id: 'pkt-007',
    namaPaket: 'Mouse Gaming',
    namaPenerima: 'Gunawan',
    alamat: 'Jl. Soekarno Hatta No. 56, Bandung Utara',
    status: 'pending',
    tanggalTambah: '2024-01-16T09:10:00Z',
    catatan: 'RGB Mouse',
    barcode: 'PKT007'
  },
  {
    id: 'pkt-008',
    namaPaket: 'Keyboard Mechanical',
    namaPenerima: 'Hani',
    alamat: 'Jl. Ahmad Yani No. 78, Bandung Tengah',
    status: 'intransit',
    tanggalTambah: '2024-01-14T15:40:00Z',
    catatan: 'Cherry MX Blue',
    barcode: 'PKT008'
  }
];

export const usePaketStore = create<PaketState>()(
  persist(
    (set, get) => ({
      pakets: dummyPakets,

      addPaket: (paketData) => {
        const newPaket: Paket = {
          ...paketData,
          id: generateId(),
          tanggalTambah: new Date().toISOString()
        };
        
        set((state) => ({
          pakets: [...state.pakets, newPaket]
        }));
      },

      updatePaket: (id, updates) => {
        set((state) => ({
          pakets: state.pakets.map(paket =>
            paket.id === id ? { ...paket, ...updates } : paket
          )
        }));
      },

      deletePaket: (id) => {
        set((state) => ({
          pakets: state.pakets.filter(paket => paket.id !== id)
        }));
      },

      getPaketById: (id) => {
        return get().pakets.find(paket => paket.id === id);
      },

      getPaketsByKarung: () => {
        // This would need to be implemented based on karung-paket relationship
        // For now, return all pakets
        return get().pakets;
      },

      markAsDelivered: (id) => {
        set((state) => ({
          pakets: state.pakets.map(paket =>
            paket.id === id 
              ? { 
                  ...paket, 
                  status: 'delivered' as const,
                  scanTimestamp: new Date().toISOString()
                } 
              : paket
          )
        }));
      }
    }),
    {
      name: 'paket-storage'
    }
  )
);