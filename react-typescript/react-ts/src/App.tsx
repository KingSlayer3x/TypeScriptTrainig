import React from "react";
import ClickCounter from "./components/ClickCounter";
import './App.css'
import UserForm from "./components/UserForm";

const App: React.FC = () => {
  return (
    <div>
      <h1>React Event-Driven Logic with TypeScript</h1>
      <ClickCounter />
      <h1>Form Handling...</h1>
      <UserForm />
    </div>
  );
};
export default App;






// import { useCallback, useMemo, useReducer } from "react";
// import Logger from "./components/Logger";
// import './App.css';
// type State = {
//   count: number;
// };

// type Action = { type: 'increment' } | { type: 'decrement' } | { type: 'reset' };
// function counterReducer(state: State, action: Action): State {
//   switch (action.type){
//     case 'increment':
//       return { count: state.count + 1 };
//     case 'decrement':
//       return { count: state.count - 1 };
//     case 'reset':
//       return { count: 0};
//     default:
//     return state;
//   }
// }
// function App() {
//   const [state, dispatch] = useReducer(counterReducer, {count: 0});
//   const isEven = useMemo(() => {
//     console.log('Calculating parity...');
//     return state.count % 2 === 0;
//   }, [state.count]);

//   const handleIncrement = useCallback(() => dispatch({ type: 'increment'}), []);
//   const handleDecrement = useCallback(() => dispatch({type: 'decrement'}), []);
//   const handleReset = useCallback(() => dispatch({type: 'reset'}), [])

//   return (
//     <>
//       <div style={{ padding: '20px', fontFamily: 'Arial'}}>
//         <h1>Adavanced Hooks Example</h1>
//         <p>Count: {state.count}</p>
//         <p style={{color: isEven ? 'green' : 'orange'}}>This number is {isEven ? 'Even' : 'Odd'}</p>
//         <div style={{marginBottom: '10px'}}>
//           <button onClick={handleIncrement}>Increment</button>
//           <button onClick={handleDecrement}>Decrement</button>
//           <button onClick={handleReset}>Reset</button>
//         </div>
//         <Logger onLog={() => console.log('Logger button clicked')} />
//       </div>
//     </>
//   )
// }

// export default App
// import useToggle from "./hooks/useToggle";
// import './App.css';

// export default function App(){
//   const [isVisible, toggleVisibility] = useToggle(false);
//   return(
//     <>
//       <div style={{padding: '20px'}}>
//         <button onClick={toggleVisibility}>
//           {isVisible ? 'Hide' : 'Show'} Message
//         </button>
//         {isVisible && <p>This is a toggled message</p>}
//       </div>
//     </>
//   )
// };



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