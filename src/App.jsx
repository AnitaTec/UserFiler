import React, { useState, useCallback, useMemo } from "react";
import UserList from "./components/UserList";

function App() {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const userList = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
    { id: 4, name: "David" },
    { id: 5, name: "Anita" },
    { id: 6, name: "Max" },
    { id: 7, name: "Charlz" },
    { id: 8, name: "Kira" },
    { id: 9, name: "Alice" },
    { id: 10, name: "Bob" },
    { id: 11, name: "Charlie" },
    { id: 12, name: "David" },
    { id: 13, name: "Anita" },
    { id: 14, name: "Max" },
    { id: 15, name: "Charlz" },
    { id: 16, name: "Kira" },
  ];

  const [filter, setFilter] = useState("");

  const filterUsers = useCallback(
    (text) => {
      return userList.filter((user) =>
        user.name.toLowerCase().includes(text.toLowerCase())
      );
    },
    [userList]
  );

  const filteredUsers = useMemo(
    () => filterUsers(filter),
    [filter, filterUsers]
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Список пользователей</h1>
      <input
        type="text"
        placeholder="Фильтровать пользователей..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "300px" }}
      />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
