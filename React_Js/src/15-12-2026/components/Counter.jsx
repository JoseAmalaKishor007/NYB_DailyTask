function Counter({ count, onIncrease }) {
  console.log("Counter rendered");

  return (
    <div>
      <h2>Counter: {count}</h2>

      <button onClick={onIncrease}>
        Increase Counter
      </button>
    </div>
  );
}

export default Counter;