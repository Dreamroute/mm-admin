import { useState } from "react";
import { Button } from "antd";

export default function App() {
    const [count, setCount] = useState<number>(0)
    const handleClick = () => {
        setCount(prev => prev + 1)
    }
    return (
        <>
            <div>
                <h1>{count}</h1>
                <Button type="primary" onClick={handleClick}>+ 1</Button>
            </div>
        </>
    )
}