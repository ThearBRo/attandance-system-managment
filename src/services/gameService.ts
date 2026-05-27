import { supabase } from "../lib/supabase";

export const getGames = async () => {
  return await supabase
    .from("games")
    .select("*")
    .order("id", { ascending: false });
};

export const createGame = async (game: any) => {
  return await supabase.from("games").insert(game);
};

export const updateGame = async (id: number, game: any) => {
  return await supabase.from("games").update(game).eq("id", id);
};

export const deleteGame = async (id: number) => {
  return await supabase.from("games").delete().eq("id", id);
};
