import { configureStore } from "@reduxjs/toolkit";

import gameReducer from "../features/games/gameSlice";
import todoReducer from "../features/todos/todoSlice";

import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    games: gameReducer,
    todos: todoReducer,
    auth: authReducer,
  },
});

// get state here :
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
