import { Check, Trash2 } from "lucide-react";
import "./task.css";

interface TaskItemProps {
  title: string;
  checked: boolean;
  onDelete: (id: string) => void;
  setChecked: (id: string) => void;
  id: string;
}

const TaskItem = ({ title, checked, onDelete, setChecked, id }: TaskItemProps) => {
  
  return (
    <div className="task-item">
      <label>
        <input type="checkbox" checked={checked} className="native-checkbox" onChange={() => setChecked(id)}  />
        <span className="custom-checkbox">
            <Check size={12} strokeWidth={5} color='#fff' />
        </span>
        <p className={checked ? "striked" : ""}>{title}</p>
      </label>
      <button className="trash-btn" onClick={() => onDelete(id)}><Trash2 color="#ccc" size={20}  /></button>
      
    </div>
  );
};

export default TaskItem;
