import {useState, useEffect} from "react";
import "../Components/To-do-list.css"
// import { error } from "console";
// import { text } from "stream/consumers";
// import { response } from "express";

function ToDoList() {

    const [list, setList] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [id, setId] = useState(null);
    const [modifiedValue, setModifiedValue] = useState("");
    const [isActive, setIsActive] = useState(false);
    const modifiedImg = "https://img.icons8.com/?size=100&id=2022&format=png&color=1A1A1A";
    const removeImg = "https://img.icons8.com/?size=100&id=78581&format=png&color=1A1A1A";
 
    //caricamento todo salvate nel db al primo avvio
    useEffect(() => {
      loadingTodo();
    }, []);

    //recupero todo da db
    const loadingTodo = async () => {
      try {
      const response = await fetch("/api/Todos");
      const todos = await response.json();
      //prendere solo il valore stringa da inserire nel frontend
      const todoTxt = todos.map(todo => todo.text);
      setList(todos);
      } catch (error) {
         console.error(`Errore nel caricamente dei todo ${error}`);
        };
    };
    
    //recupero valore stringa da inserimento todo del client
    const handleInputChange = (e) => {
      setInputValue(e.target.value);
    };
    
    //aggiungi todo da frontend tramite client
    const addList = async (e) => {
      e.preventDefault(); 
      if (inputValue.trim()) {
        //invio todo a backend
        try{
          const response = await fetch("/api/Todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: inputValue.trim() })
          });
          if (response.ok) {
            const newTodo = await response.json();
            //aggiorna stato locale 
            setList([...list, newTodo]);
            setInputValue("");
          };
        } catch (error) {console.error(`Errore, todo non aggiunto ${error}`)};
      };
    };

    //modifica todo con recupero tramite id del db 
    const modifiedList = (todo) => {
      setId(todo._id);
      setIsActive(true);
      setModifiedValue(todo.text);
    };

    const handleModifiedChange = (ev) => {
        setModifiedValue(ev.target.value);
    }

    //salvataggio modifica 
    const modifiedListSave = async (todo) => {
      try{
        const response = await fetch(`/api/Todos/${todo._id}`, {
          method: "PUT",
          headers:{"Content-type": "application/json"},
          body: JSON.stringify({text: modifiedValue.trim(), completed: todo.completed})
        });

        if (response.ok) {
          const modifiedTodo = await response.json();
          setIsActive(false);
          const newList = list.map(todo => todo._id === modifiedTodo._id ? modifiedTodo : todo );
          setList(newList);
          setId(null);
        };
      } catch (error) {console.error(`Errore durante la modifica ${error}`)};
    };

    //eliminazione todo 
    const removeItem = async (todoToRemove) => {
      try{
        const response = await fetch(`/api/Todos/${todoToRemove._id}`, {
          method: "DELETE"
        });

        if (response.ok) {const newList = list.filter(todo => todo._id !== todoToRemove._id);
          setList(newList);
        }
      } catch (error) {console.error(`Errore durante l'eliminazione, ${error}`)};
    };

    return (      
        <>
            <header>
              <h1>To do List</h1>
              <p>To do List App developed by react.js</p>
              <hr />
            </header>
            <section>
                {list.map((todo) => (
                    <article key={todo._id}>
                        <h3 className={(id === todo._id && isActive) ? "hidden" : ""}>{todo.text}</h3>
                        <input  className={`hidden ${(id === todo._id && isActive) ? "active" : ""}`} type="text" value={modifiedValue} onChange={handleModifiedChange}/>
                        <button className={`hidden ${(id === todo._id && isActive) ? "active" : ""}`}  onClick={() => modifiedListSave(todo)}>Modifica</button>
                        <button className={`handle-list ${(id === todo._id && isActive) ? "hidden" : ""}`} onClick={() => modifiedList(todo)}><img src={modifiedImg} alt="modified-icon" title="modifica"/></button>
                        <button className="handle-list" onClick={() => removeItem(todo)}><img src={removeImg} alt="remove-icon" title="rimuovi"/></button>
                    </article>
                ))}
            </section>
            <form onSubmit={addList}>
              <label htmlFor="list">Nuovo promemoria</label>
              <input type="text" value={inputValue} onChange={handleInputChange} placeholder="Aggiungi un promemoria" id="list"/>
              <button className="add" type="submit">Aggiungi</button>
            </form>
        </>
    );
};

export default ToDoList;