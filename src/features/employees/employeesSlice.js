import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { employeesApi } from '../../api/employees.api'

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await employeesApi.getAll(params)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const createEmployee = createAsyncThunk(
  'employees/create',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await employeesApi.create(formData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await employeesApi.update(id, formData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id, { rejectWithValue }) => {
    try {
      await employeesApi.delete(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

const employeesSlice = createSlice({
  name: 'employees',
  initialState: {
    list: [],
    meta: null,
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchEmployees.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.isLoading = false
        state.list = action.payload.data
        state.meta = action.payload.meta
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Create
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.unshift(action.payload)
      })
      // Update
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.list.findIndex(e => e.id === action.payload.id)
        if (index !== -1) state.list[index] = action.payload
      })
      // Delete
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(e => e.id !== action.payload)
      })
  },
})

export default employeesSlice.reducer