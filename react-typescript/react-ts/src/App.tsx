import { useEffect, useState } from "react";
import './App.css';

export default function App(){
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState<string>('');
  useEffect(() => {
    if( count > 0){
      setMessage(`You clicked ${count} times`);
    } else {
      setMessage('Start clicking...');
    }
  }, [count]);
  return(
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Incremennt</button>
      <h1>{message}</h1>
    </div>
  )
}