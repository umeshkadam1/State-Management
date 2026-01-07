import { UseMyContext } from "../MyContext";

const C = () => {
  const { setCount } = UseMyContext();

  function decrement() {
    setCount((prev) => prev - 1);
  }
  return (
    <div className="bg-gray-400 p-5">
      <h1>C</h1>
      <button onClick={decrement}>Decrease Count</button>
    </div>
  );
};

export default C;
