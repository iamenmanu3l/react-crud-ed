import React, { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert("Ingrese un título");
    onAdd({ title: title.trim(), description: desc.trim(), done: false });
    setTitle("");
    setDesc("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Título</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Descripción</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
        />
      </div>
      <div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded">
          Agregar
        </button>
      </div>
    </form>
  );
}
