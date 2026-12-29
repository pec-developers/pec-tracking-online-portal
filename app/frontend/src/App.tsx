import { useEffect, useState } from "react";
import axios from "axios";
import type { User } from "./types/user";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

function App() {
  const [message, setMessage] = useState("Loading...");
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<{ message: string }>(`${API_URL}/`)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Failed to connect to server"));

    axios
      .get<User[]>(`${API_URL}/users`)
      .then((res) => setUsers(res.data))
      .catch(() => setUsersError("Failed to fetch users"))
      .finally(() => setUsersLoading(false));
  }, []);

  return (
    <>
      <h1>PEC Tracking Online Portal</h1>
      <p>{message}</p>

      <h2>Users</h2>
      {usersLoading && <p>Loading users...</p>}
      {usersError && <p>{usersError}</p>}
      {!usersLoading && !usersError && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4}>No users found.</td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.role}</td>
                  <td>{user.department ?? "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </>
  );
}

export default App;
