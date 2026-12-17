import React, {useRef} from "react";
const UseRefDemo: React.FC = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const focusInput = () => {
        inputRef.current?.focus();
    };
    return(
        <div>
            <h2>useRef example</h2>
            <input ref={inputRef} type="text" placeholder="Type something..." />
            <button onClick={focusInput}>Focucs Input</button>
        </div>
    );
};

export default UseRefDemo;