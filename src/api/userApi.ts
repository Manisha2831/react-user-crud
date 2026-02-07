import type { User } from "../types/Users";


const API_URL = "http://localhost:3000/users";

// READ
export const getUsers = async (): Promise<User[]> => {
  const res = await fetch(API_URL);
  return res.json();
};

// CREATE
export const createUser = async (data: User): Promise<User> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

// DELETE
export const deleteUser = async (id: number): Promise<void> => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};
export const updateUser = async (id: number, data: User): Promise<User> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

