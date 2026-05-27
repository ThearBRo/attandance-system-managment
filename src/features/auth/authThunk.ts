import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  signInWithGoogle,
  logoutUser,
  getCurrentSession,
  getProfile,
  signUp,
  signIn,
} from "../../services/authService";

// SIGN UP

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({
    email,
    fullName,
    password,
  }: {
    email: string;
    fullName: string;
    password: string;
  }) => {
    const { data, error } = await signUp(email, fullName, password);

    if (error) {
      throw error;
    }
    return data.user;
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }: { email: string; password: string }) => {
    const { data, error } = await signIn(email, password);

    if (error) {
      throw error;
    }

    return data.user;
  },
);

// LOGIN GOOGLE

export const loginWithGoogle = createAsyncThunk(
  "auth/loginWithGoogle",
  async () => {
    const { data, error } = await signInWithGoogle();

    if (error) {
      throw error;
    }

    return data;
  },
);

// Check session

export const checkSession = createAsyncThunk("auth/checkSession", async () => {
  const { data, error } = await getCurrentSession();

  if (error) {
    throw error;
  }

  const session = data.session;

  if (!session) {
    return null;
  }

  const user = session.user;
  const profileResult = await getProfile(user.id);

  if (profileResult.error) {
    console.warn("Profile fetch failed, continuing with user data only.");
  }

  return {
    user,
    profile: profileResult.data || null,
  };
});

// Logout

export const logout = createAsyncThunk("auth/logout", async () => {
  const { error } = await logoutUser();

  if (error) {
    throw error;
  }
});
