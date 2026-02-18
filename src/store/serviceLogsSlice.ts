import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IServiceLog, TServiceLogFormData } from '../types';

interface ServiceLogsState {
  draft: TServiceLogFormData | null;
  logs: IServiceLog[];
  isSaving: boolean;
}

const initialState: ServiceLogsState = {
  draft: null,
  logs: [],
  isSaving: false,
};

const serviceLogsSlice = createSlice({
  name: 'serviceLogs',
  initialState,
  reducers: {
    saveDraft: (state, action: PayloadAction<TServiceLogFormData>) => {
      state.draft = action.payload;
      state.isSaving = false;
    },
    setSaving: (state) => {
      state.isSaving = true;
    },
    clearDraft: (state) => {
      state.draft = null;
    },
    addServiceLog: (state, action: PayloadAction<IServiceLog>) => {
      state.logs.push(action.payload);
      state.draft = null; 
    },
    deleteServiceLog: (state, action: PayloadAction<string>) => {
      state.logs = state.logs.filter(log => log.id !== action.payload);
    },
    updateServiceLog: (state, action: PayloadAction<IServiceLog>) => {
      const index = state.logs.findIndex(log => log.id === action.payload.id);
      if (index !== -1) {
        state.logs[index] = action.payload;
      }
    }
  },
});

export const { 
  saveDraft, 
  setSaving, 
  clearDraft, 
  addServiceLog, 
  deleteServiceLog, 
  updateServiceLog 
} = serviceLogsSlice.actions;

export default serviceLogsSlice.reducer;