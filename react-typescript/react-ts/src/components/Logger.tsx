import { memo } from "react";

type LoggerProps = {
    onLog: () => void;
};
const Logger = memo(({onLog}: LoggerProps) => {
    console.log('Logger component rendered');
    return(
        <div>
            <button onClick={onLog}>Log to console</button>
        </div>
    )
})

export default Logger;