import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
// import Todo from "./models/Todo";
import {getAllTodos, createTodo, updateTodo, deleteTodo} from "./controllers/todoController.js"

//recupero variabili d'ambiente
dotenv.config();

//connessione a mongoDB
mongoose.connect(process.env.MONGODB_URI) 
.then( () => console.log("Connessione a MongoDB effettuata"))
.catch( err => console.error("Errore di connessione" + err));

const app = express();
const PORT = 3001;

// middleware percorso file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//middleware per servire i file statici
app.use(express.static(path.join(__dirname, "..", "dist")));
// Middleware per JSON 
app.use(express.json());

//chiamate api 
app.get("/api/Todos", getAllTodos);
app.post("/api/Todos", createTodo);
app.put("/api/Todos/:id", updateTodo);
app.delete("/api/Todos/:id", deleteTodo);

// chiamata get alla homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"))
});

app.listen(PORT, () =>{
  console.log(`Server in ascolto nella porta ${PORT}`);
});

