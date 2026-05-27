import { createSlice } from "@reduxjs/toolkit";

import type { Game } from "../../types/game";
import { editGame, fetchGames, removeGame } from "./gameThunk";

interface GameState {
  games: Game[];
  loading: boolean;
  error: string | null;
}

const initialState: GameState = {
  games: [],
  loading: false,
  error: null,
};

const gameSlice = createSlice({
  name: "games",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetching Games
      .addCase(fetchGames.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.loading = false;
        state.games = action.payload;
      })
      .addCase(fetchGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })

      .addCase(editGame.fulfilled, (state, action) => {
        const { id, game } = action.payload;

        const index = state.games.findIndex((g) => g.id === id);

        if (index !== -1) {
          state.games[index] = {
            ...state.games[index],
            ...game,
          };
        }
      })

      .addCase(removeGame.fulfilled, (state, action) => {
        state.games = state.games.filter((game) => game.id !== action.payload);
      });
  },
});

export default gameSlice.reducer;
