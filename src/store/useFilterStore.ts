import { create } from 'zustand'
import type { CharacterFilters } from '@/types'

interface FilterState extends Required<Pick<CharacterFilters, 'name' | 'status' | 'species' | 'gender'>> {
  page: number
  setName: (name: string) => void
  setStatus: (status: FilterState['status']) => void
  setSpecies: (species: string) => void
  setGender: (gender: FilterState['gender']) => void
  setPage: (page: number) => void
  reset: () => void
}

const initial = {
  name: '',
  status: '' as const,
  species: '',
  gender: '' as const,
  page: 1,
}

export const useFilterStore = create<FilterState>((set) => ({
  ...initial,
  setName: (name) => set({ name, page: 1 }),
  setStatus: (status) => set({ status, page: 1 }),
  setSpecies: (species) => set({ species, page: 1 }),
  setGender: (gender) => set({ gender, page: 1 }),
  setPage: (page) => set({ page }),
  reset: () => set(initial),
}))
