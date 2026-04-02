import { createSlice, createAsyncThunk, nanoid } from "@reduxjs/toolkit";
import { fetchTasksAPI } from "./tasksAPI";

// 👉 async thunk (API call)
export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => {
    const data = await fetchTasksAPI();
    return data;
  }
);

const initialState = {
  tasks: [],
  loading: false,
};    

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: (text) => ({
        payload: { id: nanoid(), text },
      }),
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
    },
  },

  // 👉 BUILDER USE HERE
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { addTask, deleteTask } = taskSlice.actions;
export default taskSlice.reducer; 