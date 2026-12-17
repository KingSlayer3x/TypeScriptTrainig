import React from "react";
import UseRefDemo from "./components/useRef";
import UseContextDemo from "./components/UseContextDemo";

const App: React.FC = () => {
  return (
    <div>
      <h1>React Hooks with TypeScript (vite)</h1>
      <hr />
      <UseRefDemo />
      <hr />
      <UseContextDemo />
    </div>
  )
}

export default App;



// import './App.css';

// export default function App(){
//   const [count, setCount] = useState(0);
//   // const [message, setMessage] = useState<string>('');
//   // useEffect(() => {
//   //   if( count > 0){
//   //     setMessage(`You clicked ${count} times`);
//   //   } else {
//   //     setMessage('Start clicking...');
//   //   }
//   // }, [count]);
//   const message = count > 0 ? `You clicked ${count}` : 'Start Clicking...';
//   return(
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>Incremennt</button>
//       <h1>{message}</h1>
//     </div>
//   )
// }