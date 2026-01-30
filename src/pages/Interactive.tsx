import { useState } from 'react';

function Interactive() {
  const [count, setCount] = useState(0);
  const [showDelayedContent, setShowDelayedContent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleLoadContent = () => {
    setIsLoading(true);
    setShowDelayedContent(false);
    setTimeout(() => {
      setShowDelayedContent(true);
      setIsLoading(false);
    }, 3000);
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <h1
        id="interactive-title"
        data-testid="interactive-title"
        className="text-4xl font-bold text-slate-800 mb-8"
      >
        Interactive Elements Testing
      </h1>

      <div className="space-y-8 max-w-2xl mx-auto">
        <section className="border-2 border-slate-300 rounded-lg p-8 bg-white shadow-lg">
          <h2
            id="counter-section-title"
            data-testid="counter-section-title"
            className="text-2xl font-semibold text-slate-700 mb-4"
          >
            Counter Test
          </h2>
          <div className="flex items-center justify-center space-x-6">
            <button
              id="button-decrement"
              data-testid="button-decrement"
              onClick={handleDecrement}
              className="border-2 border-red-500 bg-red-100 px-6 py-3 rounded font-semibold text-red-700 hover:bg-red-200 transition-colors"
            >
              Decrement
            </button>
            <div
              id="counter-display"
              data-testid="counter-display"
              className="text-5xl font-bold text-slate-800 min-w-[100px] text-center"
            >
              {count}
            </div>
            <button
              id="button-increment"
              data-testid="button-increment"
              onClick={handleIncrement}
              className="border-2 border-green-500 bg-green-100 px-6 py-3 rounded font-semibold text-green-700 hover:bg-green-200 transition-colors"
            >
              Increment
            </button>
          </div>
        </section>

        <section className="border-2 border-slate-300 rounded-lg p-8 bg-white shadow-lg">
          <h2
            id="wait-section-title"
            data-testid="wait-section-title"
            className="text-2xl font-semibold text-slate-700 mb-4"
          >
            Wait Test (3 Second Delay)
          </h2>
          <div className="border-2 border-purple-300 rounded p-4 bg-purple-50">
            <button
              id="button-load-content"
              data-testid="button-load-content"
              onClick={handleLoadContent}
              disabled={isLoading}
              className={`w-full py-3 rounded font-semibold transition-colors ${
                isLoading
                  ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {isLoading ? 'Loading...' : 'Load Content'}
            </button>
          </div>
          {showDelayedContent && (
            <div
              id="delayed-content"
              data-testid="delayed-content"
              className="mt-4 p-4 bg-green-100 border-2 border-green-500 text-green-800 rounded"
            >
              This content appeared after a 3-second delay! Perfect for testing explicit waits in
              your automation scripts.
            </div>
          )}
        </section>

        <section className="border-2 border-slate-300 rounded-lg p-8 bg-white shadow-lg">
          <h2
            id="hover-section-title"
            data-testid="hover-section-title"
            className="text-2xl font-semibold text-slate-700 mb-4"
          >
            Hover Test
          </h2>
          <div className="border-2 border-orange-300 rounded p-6 bg-orange-50">
            <button
              id="button-hover"
              data-testid="button-hover"
              className="group relative w-full bg-orange-500 text-white py-4 rounded font-semibold hover:bg-orange-600 transition-all duration-300"
            >
              Hover Over Me
              <span
                id="hover-tooltip"
                data-testid="hover-tooltip"
                className="absolute left-1/2 -translate-x-1/2 -top-12 bg-slate-800 text-white px-4 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
              >
                Tooltip Revealed!
              </span>
            </button>
            <p className="text-sm text-slate-600 mt-4 text-center">
              This button changes color and reveals a tooltip on hover
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Interactive;
