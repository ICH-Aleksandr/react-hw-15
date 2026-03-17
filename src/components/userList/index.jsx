import React from "react";

const UserList = React.memo(({ users }) => {
  console.log("UserList перерисован");

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} — {user.age} лет
        </li>
      ))}
    </ul>
  );
});

export default UserList;
