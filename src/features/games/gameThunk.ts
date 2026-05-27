import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getGames,
  createGame,
  updateGame,
  deleteGame,
} from "../../services/gameService";

// Read Game
export const fetchGames = createAsyncThunk("games/fetchGames", async () => {
  const { data, error } = await getGames();
  if (error) {
    throw error;
  }
  return data;
});

// Create Game
export const addGame = createAsyncThunk("games/addGame", async (game: any) => {
  const { data, error } = await createGame(game);

  if (error) {
    throw error;
  }
  return data;
});

// update game
export const editGame = createAsyncThunk(
  "games/editGame",
  async ({ id, game }: { id: number; game: any }) => {
    const { error } = await updateGame(id, game);

    if (error) {
      throw error;
    }

    return { id, game };
  },
);

// delete game
export const removeGame = createAsyncThunk(
  "games/removeGame",
  async (id: number) => {
    const { error } = await deleteGame(id);

    if (error) {
      throw error;
    }
    return id;
  },
);
