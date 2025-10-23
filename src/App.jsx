import { useState } from "react";
import "./App.css";
import TaskCard from "./components/TaskCard";

function App() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  console.log(list);

  const onAdd = () => {
    setList([...list, text]);
    setText("");
  };

  const onDelete = (id) => {
    setList(list.filter((item, i) => i !== id));
  };

  return (
    <>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
      />
      <button onClick={onAdd}>Add</button>

      {list.map((item, i) => (
        <TaskCard key={i} item={item} onDelete={() => onDelete(i)} />
      ))}
    </>
  );
}

export default App;
