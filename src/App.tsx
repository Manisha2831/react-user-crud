import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import type { User } from "./types/Users";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "./api/userApi";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // CREATE + UPDATE
 const handleSubmit = async (data: User) => {
  setLoading(true);
  try {
    if (selectedUser) {
      await updateUser(selectedUser.id!, data);
      setSelectedUser(null);
    } else {
      await createUser(data);
    }
  } catch (error) {
    alert("Backend is not available in deployed environment.");
  } finally {
    setLoading(false);
    setShowForm(false);
  }
};

  // DELETE
  const handleDelete = async (id: number) => {
    await deleteUser(id);
    loadUsers();
  };

  // EDIT 
  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setShowForm(true);
  };

  return (
    <div className="container">
      {/* HEADER */}
          <h2 style={{ textAlign: "center", marginBottom: 24 }}>
  User Management
</h2>
     
       <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  }}
>
      {!showForm ? (
          <Button variant="contained" onClick={() => setShowForm(true)}>
            Add User
          </Button>
        ) : (
          <Button
            variant="outlined"
            onClick={() => {
              setShowForm(false);
              setSelectedUser(null);
            }}
          >
            Back
          </Button>
        )}
      </div>
     {showForm ? (
        <UserForm
          onSubmit={handleSubmit}
          selectedUser={selectedUser}
          loading={loading}
        />
      ) : (
        <UserList
          users={users}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}
