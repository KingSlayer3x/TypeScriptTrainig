import useToggle from "./hooks/useToggle";
import './App.css';

export default function App(){
  const [isVisible, toggleVisibility] = useToggle(false);
  return(
    <>
      <div style={{padding: '20px'}}>
        <button onClick={toggleVisibility}>
          {isVisible ? 'Hide' : 'Show'} Message
        </button>
        {isVisible && <p>This is a toggled message</p>}
      </div>
    </>
  )
};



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