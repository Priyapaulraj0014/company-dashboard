import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { projectsApi, tasksApi } from '../../api/projects.api'

export const fetchProjects = createAsyncThunk(
  'projects/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await projectsApi.getAll(params)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const createProject = createAsyncThunk(
  'projects/create',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await projectsApi.create(formData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const updateProject = createAsyncThunk(
  'projects/update',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await projectsApi.update(id, formData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const deleteProject = createAsyncThunk(
  'projects/delete',
  async (id, { rejectWithValue }) => {
    try {
      await projectsApi.delete(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const fetchTasks = createAsyncThunk(
  'projects/fetchTasks',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await tasksApi.getAll(params)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const createTask = createAsyncThunk(
  'projects/createTask',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await tasksApi.create(formData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const updateTaskStatus = createAsyncThunk(
  'projects/updateTaskStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const { data } = await tasksApi.updateStatus(id, status)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

export const deleteTask = createAsyncThunk(
  'projects/deleteTask',
  async (id, { rejectWithValue }) => {
    try {
      await tasksApi.delete(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message)
    }
  }
)

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    list: [],
    tasks: [],
    selectedProject: null,
    meta: null,
    isLoading: false,
    tasksLoading: false,
    error: null,
  },
  reducers: {
    setSelectedProject: (state, action) => {
      state.selectedProject = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Projects
      .addCase(fetchProjects.pending, (state) => { state.isLoading = true })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.isLoading = false
        state.list = action.payload.data
        state.meta = action.payload.meta
      })
      .addCase(fetchProjects.rejected, (state) => { state.isLoading = false })
      // Create Project
      .addCase(createProject.fulfilled, (state, action) => {
        state.list.unshift(action.payload)
      })
      // Update Project
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.list.findIndex(p => p.id === action.payload.id)
        if (index !== -1) state.list[index] = action.payload
      })
      // Delete Project
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.list = state.list.filter(p => p.id !== action.payload)
      })
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => { state.tasksLoading = true })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasksLoading = false
        state.tasks = action.payload.data
      })
      // Create Task
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload)
      })
      // Update Task Status
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t.id === action.payload.id)
        if (index !== -1) state.tasks[index] = action.payload
      })
      // Delete Task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(t => t.id !== action.payload)
      })
  },
})

export const { setSelectedProject } = projectsSlice.actions
export default projectsSlice.reducer