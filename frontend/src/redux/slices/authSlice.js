import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
     import axios from 'axios';

     export const register = createAsyncThunk('auth/register', async (formData, { rejectWithValue }) => {
       try {
         const response = await axios.post('http://localhost:5000/api/auth/register', formData, {
           headers: {
             'Content-Type': 'application/json',
           },
         });
         return response.data;
       } catch (err) {
         return rejectWithValue(err.response.data.msg || 'Registration failed');
       }
     });

     export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
       try {
         const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
         localStorage.setItem('token', response.data.token);
         console.log('Login API response:', response.data);
         return response.data;
       } catch (err) {
         console.error('Login API error:', err.response?.data);
         return rejectWithValue(err.response.data.msg || 'Login failed');
       }
     });

     export const updateProfile = createAsyncThunk(
       'auth/updateProfile',
       async (formData, { rejectWithValue, getState }) => {
         try {
           const token = getState().auth.token;
           const response = await axios.put('http://localhost:5000/api/users/profile', formData, {
             headers: {
               Authorization: `Bearer ${token}`,
             },
           });
           return response.data;
         } catch (err) {
           console.error('Update profile API error:', err.response?.data);
           return rejectWithValue(err.response.data.msg || 'Profile update failed');
         }
       }
     );

     const authSlice = createSlice({
       name: 'auth',
       initialState: {
         token: localStorage.getItem('token') || null,
         user: null,
         isLoading: false,
         error: null,
       },
       reducers: {
         logout: (state) => {
           state.token = null;
           state.user = null;
           localStorage.removeItem('token');
         },
         clearError: (state) => {
           state.error = null;
         },
       },
       extraReducers: (builder) => {
         builder
           .addCase(register.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(register.fulfilled, (state, action) => {
             state.isLoading = false;
             state.token = action.payload.token;
             state.user = action.payload.user;
             localStorage.setItem('token', action.payload.token);
           })
           .addCase(register.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           })
           .addCase(login.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(login.fulfilled, (state, action) => {
             state.isLoading = false;
             state.token = action.payload.token;
             state.user = action.payload.user;
           })
           .addCase(login.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           })
           .addCase(updateProfile.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(updateProfile.fulfilled, (state, action) => {
             state.isLoading = false;
             state.user = action.payload;
           })
           .addCase(updateProfile.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           });
       },
     });

     export const { logout, clearError } = authSlice.actions;
     export default authSlice.reducer;