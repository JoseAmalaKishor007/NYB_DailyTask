import useCounter from "../hooks/useCounter";

function Counter() {

    const {
        count,
        increment,
        decrement,
        reset
    } = useCounter();

    return (
        <div>

            <h2>Counter: {count}</h2>

            <button onClick={increment}>
                Increase
            </button>

            <button onClick={decrement}>
                Decrease
            </button>

            <button onClick={reset}>
                Reset
            </button>

        </div>
    );
}

export default Counter;