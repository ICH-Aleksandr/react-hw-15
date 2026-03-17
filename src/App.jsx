import React, { useState, useCallback, useMemo } from "react";
import UserList from "./components/userList";

const InitialUsers = [
  { id: 1, name: "Иван", age: 20 },
  { id: 2, name: "Мария", age: 22 },
  { id: 3, name: "Алексей", age: 21 },
  { id: 4, name: "Марина", age: 19 },
  { id: 5, name: "Даша", age: 23 },
  { id: 6, name: "Глеб", age: 24 },
  { id: 7, name: "Дима", age: 18 },
  { id: 8, name: "Гриша", age: 20 },
  { id: 9, name: "Серафим", age: 21 },
];

function App() {
  const [users] = useState(InitialUsers);
  const [query, setQuery] = useState("");
  const [counter, setCounter] = useState(0);

  const filterUsers = useCallback(
    (userList) => {
      console.log("Функция filterUsers вызвана");
      return userList.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase()),
      );
    },
    [query],
  );

  const filteredUsers = useMemo(() => {
    console.log("Список пересчитан");
    return filterUsers(users);
  }, [filterUsers, users]);

  return (
    <div>
      <h1>Список пользователей</h1>
      <div>
        <input
          type="text"
          placeholder="Поиск по имени..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
      </div>
      <p>Найдено: {filteredUsers.length} пользователей</p>

      <UserList users={filteredUsers} />

      {/* Счётчик - для проверки мемоизации */}
      {/* <button onClick={() => setCounter((c) => c + 1)}>
        Счётчик: {counter}
      </button> */}
    </div>
  );
}

export default App;
