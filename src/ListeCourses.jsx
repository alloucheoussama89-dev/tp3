import { useState } from "react";

function ListeCourses() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const ajouterItem = () => {
    if (input.trim() !== "") {
      setItems([...items, input]);
      setInput("");
    }
  };

  return (
    <div>
      <h2>Liste de courses</h2>
      <input 
        type="text" 
        placeholder="Ajouter un article"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={ajouterItem}>Ajouter</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListeCourses;
