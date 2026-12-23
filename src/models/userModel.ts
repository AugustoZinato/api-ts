import type { User } from "../interfaces/User.type";

export const userArray: User[] = [{
  id: 1, name:"augusto", email:"email@gmail.com"
}];

export function findById(id: number): User | undefined{
  return userArray.find(user => user.id === id);
}

export function findAll(): User[] {
  return [...userArray];
}

export function createUser(user: User): User {
  userArray.push(user);
  return user;
}
