import { useState } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";
import "./CreateTask.css";

export default function CreateTask({ addTask }) {
  const [task, setTask] = useState("");
  function handleSubmit(e) {
    e.preventDefault();

    if (!task.trim()) return;

    addTask(task.trim());

    setTask("");
  }

  return (
    <form onSubmit={handleSubmit} className="create-task">
      <input
        type="text"
        placeholder="Add a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button>
        Create
        <AiOutlinePlusCircle size={20} />
      </button>
    </form>
  );
}
