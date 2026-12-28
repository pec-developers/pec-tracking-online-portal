import { supabase } from "../config/supabase.js";
import type { User } from "../models/user.model.js";

export const UserRepository = {
  async findAll(): Promise<User[]> {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, passwordHash, role, department, createdAt, updatedAt")
      .order("createdAt", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }

    return (data ?? []) as User[];
  },
};
