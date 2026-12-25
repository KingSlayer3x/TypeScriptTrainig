type Task = {
    id: string;
    text: string;
    completed: boolean;
};

interface taskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function TaskItem({task, onToggle, onDelete}: taskItemProps){
    return (
        <li style={{display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid #ddd",
        }}>
            <span onClick={() => onToggle(task.id)}
                style={{ cursor: "pointer", textDecoration: task.completed ? "line-through" : "none"}}>
                    {task.text}
            </span>
            <button onClick={() => onDelete(task.id)}
                style={{ background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                    borderRadius: 5,
                }}>
                Delete
            </button>
        </li>
    );
}