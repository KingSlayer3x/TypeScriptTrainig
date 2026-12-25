import { useState } from "react";

interface TaskFormProps {
    onAdd: (text: string) => void;
}

export default function TaskForm({onAdd}: TaskFormProps){
    const [text, setText] = useState("");

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const trimmed = text.trim();
        if(!trimmed) return;
        onAdd(trimmed);
        setText("");
    };
    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10}}>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a task"
                style={{ flex: 1, padding: 8 }}
            />
            <button type="submit" style={{ padding: "8px 15px"}}>
                Add
            </button>
        </form>
    );
};