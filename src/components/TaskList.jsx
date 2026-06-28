import Task from "./Task";
import "./TaskList.css";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  const completed = tasks.filter((task) => task.completed).length;

  return (
    <section className="task-list">
      <div className="info">
        <div>
          Created <span>{tasks.length}</span>
        </div>

        <div>
         Completed <span>{completed} of {tasks.length}</span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty">
          <h3>You don't have any tasks yet</h3>
          <p>Create tasks and organize your to-do items.</p>
        </div>
      ) : (
        tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </section>
  );
}
