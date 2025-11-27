import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="border border-gray-300 p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            React + Vite
          </h1>
          <p className="text-gray-600">
            Simple React Application
          </p>
        </div>

        <div className="border border-gray-300 p-6 text-center mb-6">
          <p className="text-sm mb-4">Counter</p>
          <p className="text-4xl font-bold mb-4">{count}</p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setCount(count - 1)}
              className="border border-gray-400 px-4 py-2 hover:bg-gray-100"
            >
              -
            </button>
            <button
              onClick={() => setCount(0)}
              className="border border-gray-400 px-4 py-2 hover:bg-gray-100"
            >
              Reset
            </button>
            <button
              onClick={() => setCount(count + 1)}
              className="border border-gray-400 px-4 py-2 hover:bg-gray-100"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-300 text-center text-gray-500 text-sm">
          Edit and save to see changes
        </div>
      </div>
    </div>
  );
}

export default App;