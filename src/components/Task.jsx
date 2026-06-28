import { FaRegCircle, FaCheckCircle, FaTrash } from "react-icons/fa";
import "./Task.css";

export default function Task({ task, toggleTask, deleteTask }) {
  return (
    <div className="task">
      <button className="check" onClick={() => toggleTask(task.id)}>
        {task.completed ? <FaCheckCircle /> : <FaRegCircle />}
      </button>

      <p className={task.completed ? "completed" : ""}>{task.text}</p>

      <button className="delete" onClick={() => deleteTask(task.id)}>
        <FaTrash />
      </button>
    </div>
  );
}
