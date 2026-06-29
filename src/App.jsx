import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Study React" },
    { id: 2, title: "Go Gym" },
    { id: 3, title: "Learn Express" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <h2>Task List</h2>

      {filteredTasks.map((task) => (
        <div key={task.id} className="task-item">
          {task.title}
        </div>
      ))}
    </div>
  );
}

export default App;