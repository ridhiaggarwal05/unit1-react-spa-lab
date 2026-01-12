import { useState } from "react";
import "./App.css";
import Counter from "./components/Counter";
import Todo from "./components/Todo";
import Theme from "./components/Theme";
import Form from "./components/Form";

function App() {
  const [page, setPage] = useState("");

  return (
    <div className="container">
      <h1>UNIT – 1 : Modern Frontend Development</h1>

      <div className="menu">
        <button onClick={() => setPage("counter")}>Experiment-1</button>
        <button onClick={() => setPage("todo")}>Experiment-2</button>
        <button onClick={() => setPage("theme")}>Experiment-3</button>
        <button onClick={() => setPage("form")}>Experiment-4</button>
      </div>

      <div className="exp-box">
        {page === "counter" && <Counter />}
        {page === "todo" && <Todo />}
        {page === "theme" && <Theme />}
        {page === "form" && <Form />}
      </div>
    </div>
  );
}

export default App;
