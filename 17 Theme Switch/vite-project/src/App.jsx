import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  return (
    <>
      <div className="app" data-theme={theme}>
        <button
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          {theme === "light" ? "dark" : "light"}
        </button>
        <p>count : {count}</p>
        <div>
          <button
            onClick={() => {
              setCount((p) => p + 1);
            }}
          >
            +
          </button>
          <button
            onClick={() => {
              setCount((p) => p - 1);
            }}
          >
            -
          </button>
          <button
            onClick={() => {
              setCount(0);
            }}
          >
            0
          </button>
        </div>
      </div>
    </>
  );
}
``;

export default App;
