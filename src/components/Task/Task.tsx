import { Plus } from "lucide-react";
import "./task.css";
import { useState } from "react";
import TaskItem from "./TaskItem";

interface TaskType {
  id: string;
  content: string;
  isCompleted: boolean;
}

const Task = () => {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState<TaskType[]>([])
  

  const addTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newTask: TaskType = {
      id: crypto.randomUUID(),
      content: task,
      isCompleted: false,
    };
    setTaskList([...taskList, newTask])
    console.log(taskList);
    setTask("");
  };

  const deleteTask = (id: string) => {
    setTaskList(prev => prev.filter(task => task.id !== id))
  }

  const handleCheck = (id: string) => {
    setTaskList(prev => prev.map(task => task.id === id ? {...task, isCompleted: !task.isCompleted} : task))
  }

  return (
    <section className="task-card bottom-card">
      <header>
        <h3>My Tasks</h3>
        <form onSubmit={addTask}>
          <input
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button type="submit">
            <Plus color="#fff" />
          </button>
        </form>
      </header>
      <div>
        {taskList.map((t) => (
          <TaskItem key={t.id} title={t.content} checked={t.isCompleted} onDelete={deleteTask} setChecked={handleCheck} id={t.id} />
        ))}
      </div>
    </section>
  );
};

export default Task;
