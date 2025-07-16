<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Todo;
use Illuminate\Http\Request;

class TodoCrudController extends Controller
{
    /**
     * Recupera tutte le task aggiunte
     */
    public function index()
    {
        $todos = Todo::all();
        return response()->json($todos);
    }

    /**
     * Salva una task dopo la creazione
     */
    public function store(Request $request)
    {
        // validazione task inserita
        $request->validate([
            'task' => 'required|string|max:255'
        ]);

        // gestione responso errore in caso di input errati
        // if ($request->fails()) {
        //     return response()->json([
        //         'message' => 'Errore nell\'inserimento',
        //         'error' => $request->errors(),
        //         422
        //     ]);
        // }

        // creazione e salvataggio su db
        $todo = Todo::create([
            'task' => $request->task
        ]);

        // responso finale
        return response()->json($todo, 201);
    }

    /**
     * ricerca una singola risorsa per id
     */
    // public function show(string $id)
    // {

    // }

    /**
     * modifica una task esistente e aggiorna il db
     */
    public function update(Request $request, string $id)
    {
        //validazione
        $request->validate([
            'task' => 'required|string|max:255'
        ]);

        // ricerca su e modifica su db
        $todo = Todo::findOrFail($id);
        $todo->update([
           'task' => $request->task
        ]);

        // responso finale
        return response()->json($todo);
    }

    /**
     * elimina una task esistente dal db
     */
    public function destroy(string $id)
    {
        // ricerca ed eliminazione su db
        $todo = Todo::findOrFail($id);
        $todo->delete();

        // responso finale
        return response()->json(['message' => 'Eliminazione completata con successo']);
    }
}
