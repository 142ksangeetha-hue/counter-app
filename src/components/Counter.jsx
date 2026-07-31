import { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const decrement = () => {
        if (count > 0) {
            setCount((prevCount) => prevCount - 1);
        }
    };
    const reset = () => {
        setCount(0);
    };

    return (
        <div className="counter-container">
            <h1>Counter Application</h1>

            <h2>{count}</h2>

            {count === 0 && <p>Minimum limit reached</p>}

            <div className="button-group">
                <button onClick={increment}>Increment</button>

                <button onClick={decrement} disabled={count === 0}>
                    Decrement
                </button>

                <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
}

export default Counter;