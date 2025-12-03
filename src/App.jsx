import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const userName = [
    { id: 1, name: "Kagura" },
    { id: 2, name: "Luo Yi" },
    { id: 3, name: "Zetian" },
    { id: 4, name: "Kadita" },
    { id: 5, name: "Eudora" },
  ];

  return (
    <>
      <ul>
        {userName.map((user) => {
          return <li key={user.id}>{user.name}</li>;
        })}
      </ul>
    </>
  );
}

export default App;
