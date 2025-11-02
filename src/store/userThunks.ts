import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import type { User } from '../types/user'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

// Fetch all users
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<User[]>(API_URL)
      return response.data
    } catch (error) {
      return rejectWithValue('Error al cargar los usuarios')
    }
  }
)

// Create new user
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData: Omit<User, 'id'>, { rejectWithValue }) => {
    try {
      const response = await axios.post<User>(API_URL, userData)
      return response.data
    } catch (error) {
      return rejectWithValue('Error al crear el usuario')
    }
  }
)

// Update user
export const updateUser = createAsyncThunk(
  'users/updateUser',
  async (userData: User, { rejectWithValue }) => {
    try {
      const response = await axios.put<User>(`${API_URL}/${userData.id}`, userData)
      return response.data
    } catch (error) {
      return rejectWithValue('Error al actualizar el usuario')
    }
  }
)

// Delete user
export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (userId: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${userId}`)
      return userId
    } catch (error) {
      return rejectWithValue('Error al eliminar el usuario')
    }
  }
)