import { create } from 'zustand';
import { Transaction, Goal, Group } from '@/types/finance';

interface FinanceState {
  transactions: Transaction[];
  goals: Goal[];
  groups: Group[];
  isLoading: boolean;
  
  // Actions
  addTransaction: (transaction: Transaction) => void;
  removeTransaction: (id: string) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  removeGoal: (id: string) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setGoals: (goals: Goal[]) => void;
  setGroups: (groups: Group[]) => void;
  setLoading: (loading: boolean) => void;
  
  // Computed
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
  getBalance: () => number;
}

// Mock data for demonstration
const mockTransactions: Transaction[] = [
  {
    id: '1',
    userId: 'demo',
    type: 'income',
    amount: 5500,
    description: 'Salário',
    categoryId: 'trabalho',
    date: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: 'demo',
    type: 'expense',
    amount: 1200,
    description: 'Aluguel',
    categoryId: 'moradia',
    date: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    userId: 'demo',
    type: 'expense',
    amount: 450,
    description: 'Supermercado',
    categoryId: 'alimentacao',
    date: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    userId: 'demo',
    type: 'expense',
    amount: 150,
    description: 'Combustível',
    categoryId: 'transporte',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    userId: 'demo',
    type: 'income',
    amount: 800,
    description: 'Freelance',
    categoryId: 'trabalho',
    date: new Date(Date.now() - 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    userId: 'demo',
    type: 'expense',
    amount: 89.90,
    description: 'Streaming',
    categoryId: 'lazer',
    date: new Date(Date.now() - 86400000 * 4).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

const mockGoals: Goal[] = [
  {
    id: '1',
    userId: 'demo',
    title: 'Fundo de emergência',
    targetAmount: 15000,
    currentAmount: 8500,
    period: 'anual',
    startDate: new Date(Date.now() - 86400000 * 90).toISOString(),
    endDate: new Date(Date.now() + 86400000 * 275).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: 'demo',
    title: 'Viagem de férias',
    targetAmount: 5000,
    currentAmount: 2200,
    period: 'semestral',
    startDate: new Date(Date.now() - 86400000 * 60).toISOString(),
    endDate: new Date(Date.now() + 86400000 * 120).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

export const useFinanceStore = create<FinanceState>((set, get) => ({
  transactions: mockTransactions,
  goals: mockGoals,
  groups: [],
  isLoading: false,
  
  addTransaction: (transaction) => 
    set((state) => ({ transactions: [transaction, ...state.transactions] })),
  
  removeTransaction: (id) =>
    set((state) => ({ transactions: state.transactions.filter((t) => t.id !== id) })),
  
  addGoal: (goal) =>
    set((state) => ({ goals: [...state.goals, goal] })),
  
  updateGoal: (id, updates) =>
    set((state) => ({
      goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
    })),
  
  removeGoal: (id) =>
    set((state) => ({ goals: state.goals.filter((g) => g.id !== id) })),
  
  setTransactions: (transactions) => set({ transactions }),
  setGoals: (goals) => set({ goals }),
  setGroups: (groups) => set({ groups }),
  setLoading: (isLoading) => set({ isLoading }),
  
  getTotalIncome: () => {
    const { transactions } = get();
    return transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  },
  
  getTotalExpenses: () => {
    const { transactions } = get();
    return transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  },
  
  getBalance: () => {
    const { getTotalIncome, getTotalExpenses } = get();
    return getTotalIncome() - getTotalExpenses();
  },
}));
