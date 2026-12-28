import type { User, UserRole } from "../models/user.model.js";

export interface UserResponseDTO {
  id: string;
  name: string;
  role: UserRole;
  department: string | null;
}

export const toUserResponseDTO = ({
  id,
  name,
  role,
  department,
}: User): UserResponseDTO => ({
  id,
  name,
  role,
  department,
});
