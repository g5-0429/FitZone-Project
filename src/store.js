import { create } from 'zustand';

export const usePlanStore = create((set) => ({
  selectedPlan: '',
  billingCycle: 'monthly',
  setSelectedPlan: (selectedPlan) => set({ selectedPlan }),
  setBillingCycle: (billingCycle) => set({ billingCycle }),
  clearSelectedPlan: () => set({ selectedPlan: '' }),
}));
