import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
     import axios from 'axios';

     export const fetchUsers = createAsyncThunk('users/fetchUsers', async (_, { rejectWithValue, getState }) => {
       try {
         const token = getState().auth.token;
         console.log('Fetching users with token:', token);
         const response = await axios.get('http://localhost:5000/api/users', {
           headers: {
             Authorization: `Bearer ${token}`,
           },
         });
         console.log('Fetch users response:', response.data);
         return response.data;
       } catch (err) {
         console.error('Fetch users error:', err.response?.status, err.response?.data);
         return rejectWithValue(err.response?.data?.msg || 'Failed to fetch users');
       }
     });

     export const createUser = createAsyncThunk('users/createUser', async (userData, { rejectWithValue, getState }) => {
       try {
         const token = getState().auth.token;
         console.log('Creating user:', userData);
         const response = await axios.post('http://localhost:5000/api/users', userData, {
           headers: {
             Authorization: `Bearer ${token}`,
           },
         });
         console.log('Create user response:', response.data);
         return response.data;
       } catch (err) {
         console.error('Create user error:', err.response?.status, err.response?.data);
         return rejectWithValue(err.response?.data?.msg || 'Failed to create user');
       }
     });

     export const updateUser = createAsyncThunk('users/updateUser', async ({ id, userData }, { rejectWithValue, getState }) => {
       try {
         const token = getState().auth.token;
         console.log('Updating user ID:', id, 'Data:', userData);
         const response = await axios.put(`http://localhost:5000/api/users/${id}`, userData, {
           headers: {
             Authorization: `Bearer ${token}`,
           },
         });
         console.log('Update user response:', response.data);
         return response.data;
       } catch (err) {
         console.error('Update user error:', err.response?.status, err.response?.data);
         return rejectWithValue(err.response?.data?.msg || 'Failed to update user');
       }
     });

     export const deleteUser = createAsyncThunk('users/deleteUser', async (id, { rejectWithValue, getState }) => {
       try {
         const token = getState().auth.token;
         console.log('Deleting user with ID:', id, 'Token:', token);
         await axios.delete(`http://localhost:5000/api/users/${id}`, {
           headers: {
             Authorization: `Bearer ${token}`,
           },
         });
         console.log('User deleted:', id);
         return id;
       } catch (err) {
         console.error('Delete user error:', err.response?.status, err.response?.data);
         return rejectWithValue(err.response?.data?.msg || 'Failed to delete user');
       }
     });

     const userSlice = createSlice({
       name: 'users',
       initialState: {
         users: [],
         isLoading: false,
         error: null,
       },
       reducers: {},
       extraReducers: (builder) => {
         builder
           .addCase(fetchUsers.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(fetchUsers.fulfilled, (state, action) => {
             state.isLoading = false;
             state.users = action.payload;
           })
           .addCase(fetchUsers.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           })
           .addCase(createUser.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(createUser.fulfilled, (state, action) => {
             state.isLoading = false;
             state.users.push(action.payload);
           })
           .addCase(createUser.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           })
           .addCase(updateUser.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(updateUser.fulfilled, (state, action) => {
             state.isLoading = false;
             const index = state.users.findIndex((user) => user._id === action.payload._id);
             if (index !== -1) {
               state.users[index] = action.payload;
             }
           })
           .addCase(updateUser.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           })
           .addCase(deleteUser.pending, (state) => {
             state.isLoading = true;
             state.error = null;
           })
           .addCase(deleteUser.fulfilled, (state, action) => {
             state.isLoading = false;
             state.users = state.users.filter((user) => user._id !== action.payload);
           })
           .addCase(deleteUser.rejected, (state, action) => {
             state.isLoading = false;
             state.error = action.payload;
           });
       },
     });

     export default userSlice.reducer;