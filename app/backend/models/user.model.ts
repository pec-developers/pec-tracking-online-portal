export type UserRole = "STUDENT" | "FACULTY" | "PARENT" | "ADMIN";

export interface User {
  id: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  department: string | null;
  createdAt: string;
  updatedAt: string;
}
