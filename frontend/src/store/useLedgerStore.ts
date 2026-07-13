import { create } from 'zustand';
import { Blockchain } from '@/blockchain/Blockchain';
import { evaluateEmissionAndTrade } from '@/blockchain/smartContract';
import type {
  Block,
  CargoTransaction,
  CerTrade,
  ChainValidationResult,
  LedgerEntry,
} from '@/types/blockchain';

const engine = new Blockchain(3);

interface LedgerState {
  initialized: boolean;
  chain: Block[];
  pendingEntries: LedgerEntry[];
  isMining: boolean;
  miningAttempts: number;
  lastValidation: ChainValidationResult | null;

  init: () => Promise<void>;
  queueCargoTransaction: (tx: Omit<CargoTransaction, 'id' | 'createdAt' | 'status'>) => void;
  queueCerTrade: (params: {
    company: string;
    predictedEmission: number;
    actualEmission: number;
    pricePerUnit: number;
  }) => CerTrade | null;
  minePendingBlock: () => Promise<void>;
  validateChain: () => Promise<void>;
  tamperBlock: (index: number) => void;
}

export const useLedgerStore = create<LedgerState>((set, get) => ({
  initialized: false,
  chain: [],
  pendingEntries: [],
  isMining: false,
  miningAttempts: 0,
  lastValidation: null,

  init: async () => {
    if (get().initialized) return;
    await engine.init();
    set({ chain: [...engine.chain], initialized: true });
  },

  queueCargoTransaction: (tx) => {
    const entry: CargoTransaction = {
      ...tx,
      id: crypto.randomUUID(),
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ pendingEntries: [...s.pendingEntries, entry] }));
  },

  queueCerTrade: ({ company, predictedEmission, actualEmission, pricePerUnit }) => {
    const draft = evaluateEmissionAndTrade({
      company,
      predictedEmission,
      actualEmission,
      pricePerUnit,
    });
    if (!draft) return null;
    const entry: CerTrade = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ pendingEntries: [...s.pendingEntries, entry] }));
    return entry;
  },

  minePendingBlock: async () => {
    const { pendingEntries } = get();
    if (pendingEntries.length === 0) return;
    set({ isMining: true, miningAttempts: 0 });
    await engine.addBlock(pendingEntries, (attempts) => set({ miningAttempts: attempts }));
    set({
      chain: [...engine.chain],
      pendingEntries: [],
      isMining: false,
    });
  },

  validateChain: async () => {
    const result = await engine.validateChain();
    set({ lastValidation: result });
  },

  tamperBlock: (index: number) => {
    engine.tamperBlock(index, (entries) =>
      entries.map((e) =>
        'cargoDescription' in e ? { ...e, cargoDescription: `${e.cargoDescription} (변조됨)` } : e,
      ),
    );
    set({ chain: [...engine.chain] });
  },
}));
