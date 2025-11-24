import React, { useState } from "react";

function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [desc, setDesc] = useState(todo.description);

  function save() {
    onUpdate(todo.id, { title, description: desc });
    setEditing(false);
  }

  return (
    <div className="p-3 border rounded mb-2">
      {editing ? (
        <div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-1 border"
          />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full p-1 border mt-1"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={save}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
              Guardar
            </button>
            <button
              onClick={() => setEditing(false)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium">{todo.title}</h3>
            <p className="text-sm text-slate-600">{todo.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="px-2 py-1 bg-yellow-400 rounded"
            >
              Editar
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="px-2 py-1 bg-red-500 text-white rounded"
            >
              Eliminar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TodoList({ todos, onUpdate, onDelete }) {
  if (todos.length === 0)
    return <p className="text-slate-500">No hay tareas aún.</p>;
  return (
    <div>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}
