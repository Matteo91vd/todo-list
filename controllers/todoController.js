import Todo from "../models/Todo.js";

const getAllTodos = async (req, res) => {
    try {
    const todos = await Todo.find().sort({createdAt: -1});
    res.json(todos);
    } catch (error) {
        res.status(500).json({error: "errore nel recupero"});
    };
};

const createTodo = async (req, res) => {
    try {
        const {text} = req.body;
        if (!text || !text.trim()) return res.status(400).json({message: "messaggio non valido"});
        const newTodo = new Todo({text});
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(400).json({error: "Errore nella creazione della Todo"});
    };
};

const updateTodo = async (req, res) => {
    try{
        const {id} = req.params;
        const {text, completed} = req.body;
        const modifiedTodo = await Todo.findByIdAndUpdate(id, {text, completed}, {new: true, runValidators: true});
        if (!modifiedTodo) return res.status(404).json({message: "elemento non trovato"});
        res.json(modifiedTodo); //status 200 in questo caso è automatico
    } catch (error) {
        res.status(500).json({error: "Errore nella modifica"});
    };
};

const deleteTodo = async (req, res) => {
    try {
        const {id} = req.params;
        const eliminatedTodo = await Todo.findByIdAndDelete(id);
        if (!eliminatedTodo) return res.status(404).json({message: "impossibile eliminare"});
        res.json({message: "eliminato!"});
    } catch (error) {
        res.status(500).json({error: "Errore nell'eliminazione"});
    };
};

export {getAllTodos, createTodo, updateTodo, deleteTodo};