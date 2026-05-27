import { supabase } from "../lib/supabase";

export const signUp = async (
  email: string,
  fullName: string,
  password: string,
) => {
  return await supabase.auth.signUp({
    email,
    password,

    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  console.log(email, password);
};

export const signIn = async (email: string, password: string) => {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
};

export const signInWithGoogle = async () => {
  return await supabase.auth.signInWithOAuth({
    provider: "google",

    options: {
      redirectTo: "http://localhost:5173/dashboard",
    },
  });
};

export const logoutUser = async () => {
  return await supabase.auth.signOut();
};

export const getCurrentSession = async () => {
  return await supabase.auth.getSession();
};

export const getProfile = async (userId: string) => {
  return await supabase.from("profiles").select("*").eq("id", userId).single();
};
