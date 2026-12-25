import { ThemeProvider } from "./ThemeContext";
import ThemePanel from "./ThemePanel";

export default function App(){
  return (
    <ThemeProvider>
      <main style={{fontFamily: 'sans-serif', padding: 24}}>
        <h1>Typed Context Demo</h1>
        <ThemePanel />
      </main>
    </ThemeProvider>
  )
}




// import { useState } from "react";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";
// import { v4 as uuidv4 } from "uuid";

// type Task = {
//   id: string;
//   text: string;
//   completed: boolean;
// };
// export default function App(){
//   const [Tasks, setTasks] = useState<Task[]>([]);
//   const addTask = (text: string) => {
//     const newTask: Task = {id: uuidv4(), text, completed: false};
//     setTasks((prev) => [...prev, newTask]);
//   };
//   const toggleTask = (id: string) => {
//     setTasks((prev) =>
//       prev.map((t) => (t.id === id ? {...t, completed:  !t.completed} : t))
//     );
//   };
//   const deleteTask = (id: string) => {
//     setTasks((prev) => prev.filter((t) => t.id !== id));
//   };

//   return (
//     <div className="container">
//       <h1>Task Manager</h1>
//       <TaskForm onAdd={addTask} />
//       <TaskList tasks={Tasks} onToggle={toggleTask} onDelete={deleteTask} />
//     </div>
//   );
// }