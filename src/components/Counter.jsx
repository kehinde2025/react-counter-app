import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center w-72">
      <h1 className="text-2xl font-bold mb-4">Counter</h1>

      <p className="text-4xl font-semibold mb-6">{count}</p>

      <div className="flex justify-between">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Counter;
