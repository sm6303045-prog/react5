import { useState } from "react";
export default function Todo() {
  const [items, setItems] = useState(["BREAD", "MILK"]);
  const [task, setTask] = useState("");
  function handleChange(e) {
    console.log(e.target.value);
    setTask(e.target.value);
  }
  return (
    <div className="container">
      <h1> TODO LIST </h1>
      <input
        type="text"
        placeholder="please add your tast"
        value={task}
        onChange={handleChange}
      />
      <buttom> ADD TASK </buttom>
      {!items.length ? (
        <div> NO items!</div>
      ) : (
        items.map((items, index) => <p key={index}>{items}</p>)
      )}
    </div>
  );
}
