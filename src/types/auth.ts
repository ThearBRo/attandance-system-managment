export type UserRole = "admin" | "user" | "moderator";

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
};
