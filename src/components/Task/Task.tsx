import { Plus } from "lucide-react";
import "./task.css";
import { useEffect, useState } from "react";
import TaskItem from "./TaskItem";

interface TaskType {
  id: string;
  content: string;
  isCompleted: boolean;
}

const Task = () => {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState<TaskType[]>(() => {
    let savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      return JSON.parse(savedTasks)
    } else {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(taskList))
  }, [taskList])
  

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

  const clearCompleted = () => {
    setTaskList(prev => prev.filter(task => task.isCompleted === false))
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
      <div className="scrollable-container">
        {taskList.map((t) => (
          <TaskItem key={t.id} title={t.content} checked={t.isCompleted} onDelete={deleteTask} setChecked={handleCheck} id={t.id} />
        ))}
      </div>
      <div className="actions">
        <p onClick={clearCompleted}>Clear completed</p>
        <p>{taskList.filter(task => task.isCompleted).length} of {taskList.length} completed</p>
      </div>
    </section>
  );
};

export default Task;
