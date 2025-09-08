import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  message: '',
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: keyof FormState; value: string }>) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    resetForm: (state) => {
      return initialState;
    },
  },
});

export const { updateField, resetForm } = formSlice.actions;
export const formReducer = formSlice.reducer;
