import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserState, User, Region } from '@/types';
import { generateId } from '@/lib/utils';

const dummyUsers: User[] = [
  {
    id: 'admin',
    name: 'Administrator',
    role: 'admin',
    contact: 'admin@packez.com'
  },
  {
    id: 'kurir',
    name: 'Kurir PackEZ',
    role: 'kurir',
    contact: 'kurir@packez.com'
  }
];

const dummyRegions: Region[] = [
  {
    id: 'reg-001',
    nama: 'Bandung Utara'
  },
  {
    id: 'reg-002',
    nama: 'Bandung Tengah'
  },
  {
    id: 'reg-003',
    nama: 'Bandung Selatan'
  }
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: dummyUsers,
      regions: dummyRegions,

      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: generateId()
        };
        
        set((state) => ({
          users: [...state.users, newUser]
        }));
      },

      updateUser: (id, updates) => {
        set((state) => ({
          users: state.users.map(user =>
            user.id === id ? { ...user, ...updates } : user
          )
        }));
      },

      deleteUser: (id) => {
        set((state) => ({
          users: state.users.filter(user => user.id !== id)
        }));
      },

      getUserById: (id) => {
        return get().users.find(user => user.id === id);
      },

      addRegion: (regionData) => {
        const newRegion: Region = {
          ...regionData,
          id: generateId()
        };
        
        set((state) => ({
          regions: [...state.regions, newRegion]
        }));
      },

      updateRegion: (id, updates) => {
        set((state) => ({
          regions: state.regions.map(region =>
            region.id === id ? { ...region, ...updates } : region
          )
        }));
      },

      deleteRegion: (id) => {
        set((state) => ({
          regions: state.regions.filter(region => region.id !== id)
        }));
      }
    }),
    {
      name: 'user-storage'
    }
  )
);