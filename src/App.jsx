import { useState } from "react";

function getRandomColor() {
  return `hsl(${Math.random() * 360}, 70%, 80%)`;
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  // ➕ Добавление заметки
  const addNote = () => {
    if (!text.trim()) return;

    const newNote = {
      id: Date.now(),
      text,
      color: getRandomColor(),
    };

    setNotes([...notes, newNote]);
    setText("");
  };

  // 🔍 Поиск (НЕ удаляет, только фильтрует отображение)
  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  // 🔄 Поменять первую и последнюю
  const swapNotes = () => {
    if (notes.length < 2) return;

    const newNotes = [...notes];
    const first = newNotes[0];
    const last = newNotes[newNotes.length - 1];

    newNotes[0] = last;
    newNotes[newNotes.length - 1] = first;

    setNotes(newNotes);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Заметки</h1>

      {/* Ввод */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите заметку"
      />
      <button onClick={addNote}>Добавить</button>

      <br /><br />

      {/* Поиск */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Поиск..."
      />

      <br /><br />

      {/* Кнопка swap */}
      <button onClick={swapNotes}>
        Поменять первую и последнюю
      </button>

      <hr />

      {/* Список */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {filteredNotes.map(note => (
          <div
            key={note.id}
            style={{
              background: note.color,
              padding: "10px",
              borderRadius: "8px",
              minWidth: "150px"
            }}
          >
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
}