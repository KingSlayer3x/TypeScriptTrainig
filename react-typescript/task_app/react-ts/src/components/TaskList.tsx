import TaskItem from "./TaskItem";

type Task = {
    id: string;
    text: string;
    completed: boolean;
};
interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;

}

export default function TaskList({tasks, onToggle, onDelete}: TaskListProps){
    if(!tasks || tasks.length === 0){
        return <p>No Tasks yet, Click to Add...</p>
    }
    return (
        <ul style={{
            listStyle: "none",
            padding: 0
        }}>
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </ul>
    );
}