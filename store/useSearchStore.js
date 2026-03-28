import { create } from 'zustand'

const useSearchStore = create((set) => ({
  filters: {
    ageMin: 18,
    ageMax: 60,
    gender: '',
    country: '',
    city: '',
    maritalStatus: '',
    education: '',
    profession: '',
  },
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({
    filters: {
      ageMin: 18,
      ageMax: 60,
      gender: '',
      country: '',
      city: '',
      maritalStatus: '',
      education: '',
      profession: '',
    },
  }),
}))

export default useSearchStore
