import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../../services/todoService";

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const { data, error } = await getTodos();
  if (error) {
    throw error;
  }
  return data;
});

export const addTodo = createAsyncThunk("todos/addTodo", async (todo: any) => {
  const { data, error } = await createTodo(todo);
  if (error) {
    throw error;
  }

  return data;
});

export const editTodo = createAsyncThunk(
  "todos/editTodo",
  async ({ id, todo }: { id: number; todo: any }) => {
    const { error } = await updateTodo(id, todo);

    if (error) {
      throw error;
    }
    return { id, todo };
  },
);

export const removeTodo = createAsyncThunk(
  "todos/removeTodo",
  async (id: number) => {
    const { error } = await deleteTodo(id);

    if (error) {
      throw error;
    }
    return id;
  },
);
