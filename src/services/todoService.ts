import { supabase } from "../lib/supabase";

export const getTodos = async () => {
  return await supabase
    .from("todos")
    .select("*")
    .order("id", { ascending: false });
};

export const createTodo = async (todo: any) => {
  return await supabase.from("todos").insert(todo);
};

export const updateTodo = async (id: number, todo: any) => {
  return await supabase.from("todos").update(todo).eq("id", id);
};

export const deleteTodo = async (id: number) => {
  return await supabase.from("todos").delete().eq("id", id);
};
