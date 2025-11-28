import React, { useState } from "react";
import "./App.css";

/* -------------------- Exercice 1 : Composant Bienvenue -------------------- */
function Bienvenue({ nom }) {
  return <h2>Bienvenue, {nom} !</h2>;
}

/* -------------------- Exercice 2 : Compteur -------------------- */
function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Compteur : {count}</h3>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <button onClick={() => setCount(count - 1)}>Décrémenter</button>
    </div>
  );
}

/* -------------------- Exercice 3 : Formulaire -------------------- */
function Formulaire() {
  const [nom, setNom] = useState("");

  const afficherMessage = () => {
    if (nom.trim() !== "") {
      alert("Bonjour, " + nom + " !");
    }
  };

  return (
    <div>
      <h3>Formulaire</h3>
      <input
        type="text"
        placeholder="Entrez votre nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <button onClick={afficherMessage}>Afficher</button>
    </div>
  );
}

/* -------------------- Exercice 4 : Liste de Courses -------------------- */
function ListeCourses() {
  const [article, setArticle] = useState("");
  const [liste, setListe] = useState([]);

  const ajouterArticle = () => {
    if (article.trim() !== "") {
      setListe([...liste, article]);
      setArticle("");
    }
  };

  return (
    <div>
      <h3>Liste de Courses</h3>
      <input
        type="text"
        placeholder="Ajouter un article"
        value={article}
        onChange={(e) => setArticle(e.target.value)}
      />
      <button onClick={ajouterArticle}>Ajouter</button>

      <ul>
        {liste.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------- Mini Projet : TodoApp -------------------- */
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task.trim() !== "") {
      setTodos([
        ...todos,
        { id: Date.now(), text: task, completed: false },
      ]);
      setTask("");
    }
  };

  const toggleCompletion = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Todo List</h1>

      <input
        type="text"
        value={task}
        placeholder="Ajouter une tâche"
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Ajouter</button>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={todo.completed ? "completed" : ""}
          >
            <span onClick={() => toggleCompletion(todo.id)}>
              {todo.text}
            </span>
            <button onClick={() => deleteTask(todo.id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------- App principale -------------------- */
function App() {
  return (
    <div className="App">
      <Bienvenue nom="Oussama" />
      <Compteur />
      <Formulaire />
      <ListeCourses />
      <TodoApp />
    </div>
  );
}

export default App;
