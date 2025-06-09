// REFACTORING BY CLAUDE AI

// Migliorare la struttura dei dati:

// Invece di usare un array di stringhe, considera un array di oggetti con proprietà id, text e isEditing
// Questo eliminerebbe la necessità di un state separato per id e isActive


// Consolidare gli stati di editing:

// I tre stati id, modifiedValue e isActive potrebbero essere combinati in una singola struttura


// Migliorare la gestione degli ID:

// Usando stringhe come chiavi/id può causare problemi se ci sono duplicati
// Considera ID numerici o UUID per garantire l'unicità


// Semplificare la gestione delle classi CSS:

// Le classi condizionali potrebbero essere semplificate


// Dividere in componenti più piccoli:

// Considera di separare TodoItem in un componente a parte


import React, { useState } from "react";
import "../Components/To-do-list.css";

function ToDoListRefact() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editState, setEditState] = useState({ id: null, value: "", isActive: false });
  
  const modifiedImg = "https://img.icons8.com/?size=100&id=2022&format=png&color=1A1A1A";
  const removeImg = "https://img.icons8.com/?size=100&id=78581&format=png&color=1A1A1A";
  
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  
  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      // Usa un ID univoco basato su timestamp
      const newTodo = {
        id: Date.now().toString(),
        text: inputValue
      };
      setTodos([...todos, newTodo]);
      setInputValue("");
    }
  };

  const startEditing = (todo) => {
    setEditState({
      id: todo.id,
      value: todo.text,
      isActive: true
    });
  };

  const handleEditChange = (e) => {
    setEditState({
      ...editState,
      value: e.target.value
    });
  };

  const saveEdit = () => {
    const newTodos = todos.map(todo => 
      todo.id === editState.id ? { ...todo, text: editState.value } : todo
    );
    setTodos(newTodos);
    setEditState({ id: null, value: "", isActive: false });
  };

  const removeTodo = (idToRemove) => {
    setTodos(todos.filter(todo => todo.id !== idToRemove));
  };

  return (
    <>
      <header>
        <h1>To do List</h1>
        <p>To do List App developed by react.js</p>
        <hr />
      </header>
      
      <section>
        {todos.map((todo) => (
          <article key={todo.id}>
            {editState.isActive && editState.id === todo.id ? (
              <>
                <input
                  className="active"
                  type="text"
                  value={editState.value}
                  onChange={handleEditChange}
                />
                <button className="active" onClick={saveEdit}>Salva</button>
              </>
            ) : (
              <>
                <h3>{todo.text}</h3>
                <button 
                  className="handle-list" 
                  onClick={() => startEditing(todo)}
                >
                  <img src={modifiedImg} alt="modified-icon" title="modifica"/>
                </button>
              </>
            )}
            <button 
              className={`handle-list ${editState.isActive && editState.id === todo.id ? "hidden" : ""}`} 
              onClick={() => removeTodo(todo.id)}
            >
              <img src={removeImg} alt="remove-icon" title="rimuovi"/>
            </button>
          </article>
        ))}
      </section>
      
      <form onSubmit={addTodo}>
        <label htmlFor="list">Nuovo promemoria</label>
        <input 
          type="text" 
          value={inputValue} 
          onChange={handleInputChange} 
          placeholder="Aggiungi un promemoria" 
          id="list"
        />
        <button className="add" type="submit">Aggiungi</button>
      </form>
    </>
  );
}

export default ToDoListRefact;


// Principali miglioramenti:

// Uso di oggetti per i to-do items con ID univoci
// Consolidamento dello stato di editing in un unico oggetto editState
// Logica di rendering semplificata con operatore condizionale
// Miglioramento dei nomi delle funzioni per maggiore chiarezza
// Funzioni separate per iniziare e salvare la modifica

// Questo refactoring mantiene tutte le funzionalità ma rende il codice più robusto e più facile da estendere in futuro.