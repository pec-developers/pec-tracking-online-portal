import { toUserResponseDTO, type UserResponseDTO } from "../dtos/user.dto.js";
import { UserRepository } from "../repositories/user.repository.js";

export const UserService = {
  async getAllUsers(): Promise<UserResponseDTO[]> {
    const users = await UserRepository.findAll();
    return users.map(toUserResponseDTO);
  },
};
