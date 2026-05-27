import { fetchTodos } from "./todoThunk";

import type { Todo } from "../../types/todo";
import { createSlice } from "@reduxjs/toolkit";

interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

const initialState: TodoState = {
  todos: [],
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //Fetch Todo
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        ((state.loading = false), (state.todos = action.payload));
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = true;
        state.error = action.error.message || null;
      });
  },
});

export default todoSlice.reducer;
