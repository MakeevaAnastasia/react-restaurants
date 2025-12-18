import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState } from './types';

const initialState: AuthState = {
  isLoggedIn: false,
  isAdmin: false,
  userName: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ name: string; email: string }>) => {
      state.isLoggedIn = true;
      state.userName = action.payload.name;
      state.isAdmin = action.payload.email === 'admin@example.com';
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.isAdmin = false;
      state.userName = '';
    },
  },
});

export const { login, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;