import { useState, useEffect, useRef } from "react";
import { 
  generateRandomArray, 
  bubbleSortSteps, 
  selectionSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  quickSortSteps,
  heapSortSteps,
} from "./utils";
// --- Algorithm Complexity Information ---
const SORT_ALGORITHMS_INFO = {
  bubbleSort: {
    name: "冒泡排序",
    timeComplexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
    spaceComplexity: "O(1)",
  },
  selectionSort: {
    name: "选择排序",
    timeComplexity: {
      best: "O(n^2)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
    spaceComplexity: "O(1)",
  },
  insertionSort: {
    name: "插入排序",
    timeComplexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
    spaceComplexity: "O(1)",
  },
  mergeSort: {
    name: "归并排序",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(n)",
  },
  quickSort: {
    name: "快速排序",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n^2)", // Worst case for already sorted or nearly sorted arrays with bad pivot choice
    },
    spaceComplexity: "O(log n) to O(n)", // Depends on recursion stack depth
  },
  heapSort: {
    name: "堆排序",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(1)",
  },
};

// --- Main App Component ---
const App = () => {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(5);
  // 用于显示在输入框中的值
  const [displaySize, setDisplaySize] = useState(5);
  const [history, setHistory] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [algorithm, setAlgorithm] = useState("bubbleSort");
  const [isSorting, setIsSorting] = useState(false);
  const [speed, setSpeed] = useState(300); // milliseconds
  const timeoutRef = useRef(null);

  // Initialize array on component mount or arraySize change
  useEffect(() => {
    handleGenerateArray();
  }, [arraySize]);

  // Auto-play functionality
  useEffect(() => {
    if (isSorting && currentStepIndex < history.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, speed);
    } else if (currentStepIndex === history.length - 1) {
      setIsSorting(false); // Stop when finished
    }
    return () => clearTimeout(timeoutRef.current);
  }, [isSorting, currentStepIndex, history, speed]);

  // Function to generate a new random array
  const handleGenerateArray = () => {
    const newArray = generateRandomArray(arraySize);
    setArray(newArray);
    setHistory([]);
    setCurrentStepIndex(0);
    setIsSorting(false);
  };

  // Function to start the sorting process
  const startSort = () => {
    let generatedHistory = [];
    switch (algorithm) {
      case "bubbleSort":
        generatedHistory = bubbleSortSteps([...array]);
        break;
      case "selectionSort":
        generatedHistory = selectionSortSteps([...array]);
        break;
      case "insertionSort":
        generatedHistory = insertionSortSteps([...array]);
        break;
      case "mergeSort":
        generatedHistory = mergeSortSteps([...array]);
        break;
      case "quickSort":
        generatedHistory = quickSortSteps([...array]);
        break;
      case "heapSort":
        generatedHistory = heapSortSteps([...array]);
        break;
      default:
        generatedHistory = [
          {
            array: [...array],
            comparisons: [],
            swaps: [],
            sorted: [],
            explanation: "请选择一个算法并点击开始。",
          },
        ];
    }
    setHistory(generatedHistory);
    setCurrentStepIndex(0);
    setIsSorting(true);
  };

  // Control functions
  const nextStep = () => {
    setIsSorting(false);
    if (currentStepIndex < history.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setIsSorting(false);
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const resetSort = () => {
    setIsSorting(false);
    setHistory([]);
    setCurrentStepIndex(0);
    handleGenerateArray(); // Reset to a new random array
  };

  // Get current state from history
  const currentStep = history[currentStepIndex] || {
    array: array,
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "点击 '生成新数组' 或 '开始排序'。",
  };

  const currentAlgorithmInfo = SORT_ALGORITHMS_INFO[algorithm];

  const sortTypes = [
    {
      label: "冒泡排序",
      value: "bubbleSort",
    },
    {
      label: "选择排序",
      value: "selectionSort",
    },
    {
      label: "插入排序",
      value: "insertionSort",
    },
    {
      label: "归并排序",
      value: "mergeSort",
    },
    {
      label: "快速排序",
      value: "quickSort",
    },
    {
      label: "堆排序",
      value: "heapSort",
    },
  ];

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    // 实时更新显示值
    setDisplaySize(inputValue);

    // 验证用户输入
    const size = parseInt(inputValue, 10);

    // 如果输入是有效的数字，并且在合法范围内，就更新实际值
    if (!isNaN(size) && size >= 5 && size <= 50) {
      setArraySize(size);
    }
  };

  const handleInputBlur = () => {
    const size = parseInt(displaySize, 10);

    // 如果失焦时，displaySize 不是一个合法的数字，则重置为5
    if (isNaN(size) || size < 5 || size > 50) {
      if(size < 5) {
        setArraySize(5);
        setDisplaySize(5);
      }else if(size > 50) {
        setArraySize(50);
        setDisplaySize(50)
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-inter p-4 sm:p-8 flex flex-col items-center">
      <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-center text-blue-400">
        排序算法可视化
      </h1>

      {/* Controls Section */}
      <div className="w-full max-w-4xl bg-gray-700 p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row items-center justify-around space-y-4 md:space-y-0 md:space-x-4">
        {/* Algorithm Selection */}
        <div className="flex flex-col items-center">
          <label
            htmlFor="algorithm-select"
            className="text-lg font-semibold mb-2"
          >
            选择算法:
          </label>
          <div className="relative inline-block w-full md:w-auto">
            <select
              id="algorithm-select"
              className="block appearance-none w-full bg-gray-600 border border-gray-500 text-white py-3 px-4 pr-8 rounded-lg shadow leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
              value={algorithm}
              onChange={(e) => {
                setAlgorithm(e.target.value);
                setHistory([]);
                setCurrentStepIndex(0);
                setIsSorting(false);
              }}
            >
              {sortTypes.map((item) => {
                return <option value={item.value}>{item.label}</option>;
              })}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Array Size */}
        <div className="flex flex-col items-center">
          <label htmlFor="array-size" className="text-lg font-semibold mb-2">
            数组大小:
          </label>
          <input
            type="number"
            id="array-size"
            className="w-24 bg-gray-600 border border-gray-500 text-white py-2 px-3 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            // 绑定显示值
            value={displaySize}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            min="5"
            max="50"
          />
        </div>

        {/* Speed Control */}
        <div className="flex flex-col items-center">
          <label htmlFor="speed-range" className="text-lg font-semibold mb-2">
            动画速度:
          </label>
          <input
            type="range"
            id="speed-range"
            min="50"
            max="1000"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-32 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer range-lg"
          />
          <span className="text-sm text-gray-300">{speed}ms</span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleGenerateArray}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            生成新数组
          </button>
          <button
            onClick={startSort}
            disabled={
              isSorting ||
              (history.length > 0 && currentStepIndex === history.length - 1)
            }
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSorting ? "排序ing" : "开始排序"}
          </button>
          <button
            onClick={() => setIsSorting(!isSorting)}
            disabled={
              history.length === 0 || currentStepIndex === history.length - 1
            }
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSorting ? "暂停" : "播放"}
          </button>
        </div>
      </div>

      <div className="flex w-full max-w-4xl gap-10">
        {/* Complexity Display */}
        {currentAlgorithmInfo && (
          <div className="flex-1/2 w-full max-w-4xl bg-gray-700 p-4 rounded-xl shadow-lg mb-8 text-center">
            <h3 className="text-xl font-semibold mb-2 text-blue-300">
              {currentAlgorithmInfo.name} 复杂度:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-lg font-medium text-gray-200">时间复杂度:</p>
                <p className="text-md text-gray-300">
                  最佳:{" "}
                  <span className="font-bold">
                    {currentAlgorithmInfo.timeComplexity.best}
                  </span>
                </p>
                <p className="text-md text-gray-300">
                  平均:{" "}
                  <span className="font-bold">
                    {currentAlgorithmInfo.timeComplexity.average}
                  </span>
                </p>
                <p className="text-md text-gray-300">
                  最差:{" "}
                  <span className="font-bold">
                    {currentAlgorithmInfo.timeComplexity.worst}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-lg font-medium text-gray-200">空间复杂度:</p>
                <p className="text-md text-gray-300">
                  <span className="font-bold">
                    {currentAlgorithmInfo.spaceComplexity}
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Color Legend */}
        <div className="flex-1/2 w-full max-w-4xl bg-gray-700 p-4 rounded-xl shadow-lg mb-8 text-center">
          <h3 className="text-xl font-semibold mb-4 text-blue-300">
            颜色含义:
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-blue-500 border border-blue-400"></div>
              <span className="text-gray-200">默认状态</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-yellow-500 border border-yellow-400"></div>
              <span className="text-gray-200">正在比较</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-red-500 border border-red-400"></div>
              <span className="text-gray-200">正在交换/移动</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-green-500 border border-green-400"></div>
              <span className="text-gray-200">已排序</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="w-full max-w-4xl bg-gray-700 p-6 rounded-xl shadow-lg mb-8">
        <div className="flex items-end justify-center h-64 border-b-2 border-gray-600 pb-2 space-x-0.5">
          {currentStep.array.map((value, idx) => {
            const isComparing = currentStep.comparisons.includes(idx);
            const isSwapping = currentStep.swaps.includes(idx);
            const isSorted = currentStep.sorted.includes(idx);

            let barColor = "bg-blue-500"; // Default
            if (isSorted) {
              barColor = "bg-green-500"; // Sorted
            } else if (isSwapping) {
              barColor = "bg-red-500"; // Swapping
            } else if (isComparing) {
              barColor = "bg-yellow-500"; // Comparing
            }

            return (
              <div
                key={idx}
                className={`bar flex-grow rounded-t-md flex items-end justify-center text-xs font-bold text-white ${barColor}`}
                style={{
                  height: `${(value / 100) * 90 + 10}%`, // Scale height from 10% to 100%
                  width: `${100 / arraySize}%`, // Adjust width based on array size
                  minWidth: "2px", // Minimum width for very large arrays
                }}
              >
                <span className="mb-1 hidden sm:block">{value}</span>{" "}
                {/* Show value on larger screens */}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Navigation and Explanation */}
      <div className="w-full max-w-4xl bg-gray-700 p-6 rounded-xl shadow-lg">
        <div className="flex justify-center mb-4 space-x-4">
          <button
            onClick={prevStep}
            disabled={currentStepIndex === 0}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            上一步
          </button>
          <button
            onClick={nextStep}
            disabled={
              currentStepIndex === history.length - 1 || history.length === 0
            }
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一步
          </button>
          <button
            onClick={() => setIsSorting(!isSorting)}
            disabled={
              history.length === 0 || currentStepIndex === history.length - 1
            }
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSorting ? "暂停" : "播放"}
          </button>
          <button
            onClick={resetSort}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            重置
          </button>
        </div>
        <div className="text-center text-lg mb-4">
          步骤: {currentStepIndex + 1} / {history.length || 1}
        </div>
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-600">
          <h3 className="text-xl font-semibold mb-2 text-blue-300">
            当前步骤解释:
          </h3>
          <p className="text-gray-200">{currentStep.explanation}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
