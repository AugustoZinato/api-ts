import { User } from "../interfaces/User.type";
import { findById, findAll, createUser } from "../models/userModel";

type RegisterUserInput = Omit<User, "id">;

let nextId = 1;

export function listUsers(): User[] {
  return findAll();
}

export function getUserById(id: number): User {
  const user = findById(id);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }
  return user;
}

export function registerUser(userInput: RegisterUserInput): User {
  const normalizedEmail = userInput.email.trim().toLowerCase();

  const alreadyExists = findAll().some(user => user.email.trim().toLowerCase() === normalizedEmail);

  if (alreadyExists) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }
  const newUser: User = {
    id: nextId++,
    ...userInput,
    email:normalizedEmail
  }
  return createUser(newUser);
}
