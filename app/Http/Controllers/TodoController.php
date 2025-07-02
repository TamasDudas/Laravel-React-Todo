<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Todo;

class TodoController extends Controller
{
    public function index()
    {
        // Az összes todo lekérése, legújabb először
        $todos = Todo::orderBy('created_at', 'desc')->get();
        return inertia('Todos/Index', ['todos' => $todos]);
    }


    public function store(Request $request) //get the todo by route model binding
    {
        // Validáció
        $request->validate(([
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'priority' => 'required|in:low,medium,high',

            'due_date' => 'nullable|date',
        ]));

        // Új todo létrehozása
        Todo::create([

              'title' => $request->title,
              'description' => $request->description,
              'priority' => $request->priority,
              'completed' => false, // Alapértelmezett érték
              'due_date' => $request->due_date,
          ]);

        return redirect()->route('todos.index');

    }

    public function edit(Todo $todo)
    {
        return inertia('Todos/Edit', ['todo' => $todo]);
    }

    public function update(Request $request, Todo $todo)
    {
        //Validáció
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'priority' => 'required|in:low,medium,high',
            'due_date' => 'nullable|date',
        ]);

        //Todo frissítése (completed mező kihagyva)
        $todo->update([
            'title' => $request->title,
            'description' => $request->description,
            'priority' => $request->priority,
            'due_date' => $request->due_date,
        ]);

        return redirect()->route('todos.index');
    }

    public function destroy(Todo $todo)
    {
        $todo->delete(); // Todo törlése
        return redirect()->route('todos.index');
    }

    public function toggle(Todo $todo) //get the todo by route model binding
    {
        $todo->completed = !$todo->completed; // Toggle completed state
        $todo->save(); // Save the updated state
        return redirect()->route('todos.index');
    }
}
