export type UserRole = "STUDENT" | "FACULTY" | "PARENT" | "ADMIN";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department: string | null;
}
