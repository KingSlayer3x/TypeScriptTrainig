import React, {useState} from "react";

const ClickCounter: React.FC = () => {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount(prevCount => prevCount + 1);
    };
    return (
        <div>
            <h2>Event-Driven Click Counter</h2>
            <p>You Clicked the button {count}</p>
            <button onClick={handleClick}>Click me!</button>
        </div>
    );
};

export default ClickCounter;